import type { Contractor } from '@/lib/types'
import { createAdminClient } from '@/lib/supabase/admin'
import { TRADE_KEY } from '@/lib/trade-scope'
import { citySlug } from '@/lib/slug'

type Order = [column: string, opts: { ascending: boolean; nullsFirst?: boolean }][]

// Top 20 contractors in one city, matched by URL slug (stored names carry
// punctuation like "St. Louis", so the match runs in JS, not SQL).
// Two steps on purpose: pulling `select('*')` state-wide was ~10 MB per CA
// render and drove ~$65/mo of Supabase egress. Step 1 fetches only id+city
// for the state; step 2 fetches full rows for the ≤20 matches.
export async function getCityContractors(slug: string, stateAbbr: string, order: Order): Promise<Contractor[]> {
  const db = createAdminClient()

  let q = db
    .from('contractors')
    .select('id, city')
    .eq('trade', TRADE_KEY)
    .eq('state', stateAbbr)
    .neq('subscription_status', 'cancelled')
  for (const [col, opts] of order) q = q.order(col, opts)
  const { data: slim } = await q

  const ids = (slim ?? []).filter((c) => citySlug(c.city) === slug).slice(0, 20).map((c) => c.id as string)
  if (!ids.length) return []

  const { data } = await db.from('contractors').select('*').in('id', ids)
  const byId = new Map((data ?? []).map((c) => [c.id, c]))
  return ids.map((id) => byId.get(id)).filter(Boolean) as unknown as Contractor[]
}

// Name + slug for EVERY contractor in a city, so the city page can link the
// ones past the top-20 cards. Without this, 2,417 listings in 79 big cities
// had no internal link at all (Dec 2026 crawl).
// ponytail: one state-wide query; Supabase caps a response at 1,000 rows and the
// biggest state is at 922. Page with .range() when a state passes 1,000.
export async function getCityContractorLinks(slug: string, stateAbbr: string): Promise<{ slug: string; company_name: string }[]> {
  const { data } = await createAdminClient()
    .from('contractors')
    .select('slug, company_name, city')
    .eq('trade', TRADE_KEY)
    .eq('state', stateAbbr)
    .neq('subscription_status', 'cancelled')
    .order('company_name')
  return (data ?? []).filter((c) => citySlug(c.city) === slug)
}
