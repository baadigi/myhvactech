import { readFileSync } from 'node:fs'
import path from 'node:path'
import { NextRequest, NextResponse } from 'next/server'
import { revalidatePath } from 'next/cache'
import { createAdminClient } from '@/lib/supabase/admin'
import { TRADE_KEY } from '@/lib/trade-scope'
import type { SiteFacts } from '@/lib/types'

// One-off: loads the remaining rewritten listings in data/listings-2026-12-31b.json.
// Safe to re-run: a listing that already has this batch's site_facts.checked_on is skipped,
// and claimed, owned, paying or hidden listings are never touched.
// ponytail: single-use route, delete it with its cron entry and data file in the next update.
export const maxDuration = 300
export const dynamic = 'force-dynamic'

const EXPIRES = Date.UTC(2027, 0, 4) // stops acting after this, so an undo is not overwritten

interface ProfileRow {
  slug: string
  description: string
  short_description: string
  faq: { question: string; answer: string }[]
  system_types: string[]
  building_types_served: string[]
  brands_serviced: string[]
  year_established: number | null
  license_number: string | null
  offers_24_7: boolean
  offers_service_agreements: boolean
  services: string[]
  site_facts: SiteFacts
}

function chunk<T>(list: T[], size: number): T[][] {
  return Array.from({ length: Math.ceil(list.length / size) }, (_, i) => list.slice(i * size, (i + 1) * size))
}

export async function GET(request: NextRequest) {
  const secret = process.env.CRON_SECRET
  if (!secret || request.headers.get('authorization') !== `Bearer ${secret}`) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }
  if (Date.now() > EXPIRES) return NextResponse.json({ message: 'expired' })

  const dry = request.nextUrl.searchParams.get('dry') === '1'
  const profiles = JSON.parse(
    readFileSync(path.join(process.cwd(), 'data/listings-2026-12-31b.json'), 'utf8')
  ) as ProfileRow[]
  const db = createAdminClient()

  const live = new Map<string, { id: string; attributes: Record<string, unknown> }>()
  for (const part of chunk(profiles.map((p) => p.slug), 150)) {
    const { data, error } = await db
      .from('contractors')
      .select('id, slug, attributes')
      .eq('trade', TRADE_KEY)
      .in('slug', part)
      .is('owner_id', null)
      .is('stripe_customer_id', null)
      .not('is_claimed', 'is', true)
      .neq('subscription_status', 'cancelled')
    if (error) return NextResponse.json({ error: error.message }, { status: 500 })
    for (const row of data ?? []) live.set(row.slug, { id: row.id, attributes: row.attributes ?? {} })
  }

  const todo = profiles.flatMap((p) => {
    const row = live.get(p.slug)
    const done = (row?.attributes.site_facts as SiteFacts | undefined)?.checked_on === p.site_facts.checked_on
    return row && !done ? [{ p, row }] : []
  })
  if (dry || !todo.length) return NextResponse.json({ total: profiles.length, eligible: live.size, todo: todo.length })

  // Services first: the profile update carries the "done" marker, so a failure here is retried.
  const links = todo.flatMap(({ p, row }) => p.services.map((service_id) => ({ contractor_id: row.id, service_id })))
  for (const part of chunk(links, 500)) {
    const { error } = await db
      .from('contractor_services')
      .upsert(part, { onConflict: 'contractor_id,service_id', ignoreDuplicates: true })
    if (error) return NextResponse.json({ error: `services: ${error.message}` }, { status: 500 })
  }

  let ok = 0
  const failed: string[] = []
  for (const part of chunk(todo, 20)) {
    await Promise.all(
      part.map(async ({ p, row }) => {
        const { slug, services: _services, site_facts, ...fields } = p
        const { data, error } = await db
          .from('contractors')
          .update({
            ...fields,
            meta_description: p.short_description,
            qa_snippets: [], // not null: null puts the row back in the enrich-listings queue
            attributes: { ...row.attributes, site_facts },
          })
          .eq('id', row.id)
          .is('owner_id', null)
          .select('id')
        if (error || !data?.length) {
          failed.push(slug)
          console.error('[apply-profiles]', slug, error?.message ?? 'no row updated')
        } else ok++
      })
    )
  }

  revalidatePath('/', 'layout')
  return NextResponse.json({ total: profiles.length, updated: ok, failed })
}
