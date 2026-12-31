import type { Contractor } from '@/lib/types'
import { createAdminClient } from '@/lib/supabase/admin'
import { TRADE_KEY } from '@/lib/trade-scope'
import { CARD_COLUMNS } from '@/lib/contractor-fields'
import { citySlug } from '@/lib/slug'
import { cityCenter, milesBetween } from '@/lib/search-geo'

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

  const { data } = await db.from('contractors').select(CARD_COLUMNS).in('id', ids)
  const byId = new Map((data ?? []).map((c) => [c.id, c]))
  return ids.map((id) => byId.get(id)).filter(Boolean) as unknown as Contractor[]
}

export interface CityListing {
  slug: string
  company_name: string
  city: string
  system_types: string[] | null
  offers_24_7: boolean | null
  google_rating: number | null
  google_review_count: number | null
}

const NEARBY = 8

// EVERY listing in a city, for the counts, the systems table and the links past the
// top-20 cards, plus the closest other cities that have a page worth visiting.
// ponytail: one state-wide query; Supabase caps a response at 1,000 rows and the
// biggest state is at 922. Page with .range() when a state passes 1,000.
export async function getCityListings(slug: string, stateAbbr: string): Promise<{ listings: CityListing[]; nearby: string[] }> {
  const { data } = await createAdminClient()
    .from('contractors')
    .select('slug, company_name, city, state, system_types, offers_24_7, google_rating, google_review_count, google_lat, google_lng')
    .eq('trade', TRADE_KEY)
    .eq('state', stateAbbr)
    .neq('subscription_status', 'cancelled')
    .order('company_name')

  const byCity = new Map<string, NonNullable<typeof data>>()
  for (const c of data ?? []) {
    if (!c.city) continue
    const key = citySlug(c.city)
    byCity.set(key, [...(byCity.get(key) ?? []), c])
  }

  const listings = byCity.get(slug) ?? []
  const center = (rows: typeof listings) => cityCenter(rows.filter((r) => r.google_lat != null && r.google_lng != null))
  const here = center(listings)
  const nearby = !here ? [] : [...byCity]
    // Cities under 3 listings are noindexed, so do not send people there.
    .filter(([key, rows]) => key !== slug && rows.length >= 3)
    .flatMap(([, rows]) => {
      const there = center(rows)
      return there ? [{ city: rows[0].city as string, miles: milesBetween(here, there) }] : []
    })
    .sort((a, b) => a.miles - b.miles)
    .slice(0, NEARBY)
    .map((c) => c.city)

  return { listings, nearby }
}
