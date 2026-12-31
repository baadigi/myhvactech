import { unstable_cache } from 'next/cache'
import { US_STATES } from '@/lib/constants'
import { boxAround, milesBetween, type Point } from '@/lib/search-geo'
import { createAdminClient } from '@/lib/supabase/admin'
import { TRADE_KEY } from '@/lib/trade-scope'

export interface HomeFirm {
  id: string
  slug: string
  company_name: string
  city: string
  state: string
  phone: string
  google_rating: number
  google_review_count: number
  system_types: string[] | null
  miles: number | null
}

/** Listing count, city count and the biggest cities. Cached for a day. */
export const getDirectoryStats = unstable_cache(
  async () => {
    const db = createAdminClient()
    const cities = new Map<string, { city: string; state: string; count: number }>()
    let total = 0
    // Supabase caps a response at 1,000 rows, so page through all of them.
    for (let from = 0; ; from += 1000) {
      const { data, error } = await db
        .from('contractors')
        .select('city, state')
        .eq('trade', TRADE_KEY)
        .neq('subscription_status', 'cancelled')
        .order('id')
        .range(from, from + 999)
      if (error) throw error // never cache a partial count
      total += data.length
      for (const row of data) {
        if (!row.city || !row.state) continue
        const city = row.city.trim()
        const state = row.state.trim().toUpperCase()
        const key = `${city.toLowerCase()}|${state}`
        const hit = cities.get(key)
        if (hit) hit.count++
        else cities.set(key, { city, state, count: 1 })
      }
      if (data.length < 1000) break
    }
    const top = [...cities.values()]
      .sort((a, b) => b.count - a.count)
      .slice(0, 12)
      .map((c) => ({ ...c, state: US_STATES.find((s) => s.abbr === c.state)?.name ?? c.state }))
    return { total, cityCount: cities.size, top }
  },
  ['home-directory-stats', TRADE_KEY],
  { revalidate: 86400 },
)

const FIRM_COLUMNS =
  'id, slug, company_name, city, state, phone, google_rating, google_review_count, system_types, google_lat, google_lng'

/** Six firms for the homepage: rated 4+ from 5+ Google reviews, with a phone number.
 *  Firms with commercial systems on file come first, then the closest others. */
export async function getHomeFirms(near: Point | null): Promise<HomeFirm[]> {
  const base = () =>
    createAdminClient()
      .from('contractors')
      .select(FIRM_COLUMNS)
      .eq('trade', TRADE_KEY)
      .neq('subscription_status', 'cancelled')
      .not('phone', 'is', null)
      .gte('google_rating', 4)
      .gte('google_review_count', 5)

  if (near) {
    const RADIUS = 40
    const box = boxAround(near, RADIUS)
    const { data } = await base()
      .gte('google_lat', box.minLat)
      .lte('google_lat', box.maxLat)
      .gte('google_lng', box.minLng)
      .lte('google_lng', box.maxLng)
    const firms = pickNearest(
      (data ?? []).map((f) => ({ ...f, miles: milesBetween(near, { lat: f.google_lat, lng: f.google_lng }) })),
      RADIUS,
    )
    if (firms.length >= 3) return firms
  }

  const { data } = await base()
    .not('system_types', 'is', null)
    .neq('system_types', '{}')
    .order('google_review_count', { ascending: false })
    .limit(6)
  return (data ?? []).map((f) => ({ ...f, miles: null }))
}

export function pickNearest<T extends { miles: number; system_types: string[] | null }>(firms: T[], radius: number): T[] {
  const byMiles = firms.filter((f) => f.miles <= radius).sort((a, b) => a.miles - b.miles)
  const hasSystems = (f: T) => (f.system_types?.length ?? 0) > 0
  return [...byMiles.filter(hasSystems), ...byMiles.filter((f) => !hasSystems(f))]
    .slice(0, 6)
    .sort((a, b) => a.miles - b.miles)
}

const SMALL: Record<string, string> = { INC: 'Inc', CO: 'Co', AIR: 'Air', AND: 'and', THE: 'The', OF: 'of', SON: 'Son', HVAC: 'HVAC' }

/** Many names are stored in all caps. "BUILDING AIRE INC." → "Building Aire Inc."; initials like "ABM" stay. */
export function displayName(name: string): string {
  if (name !== name.toUpperCase()) return name
  return name.replace(/[A-Z]+/g, (w) => SMALL[w] ?? (w.length < 4 && !/^[^AEIOU][AEIOU][^AEIOU]$/.test(w) ? w : w[0] + w.slice(1).toLowerCase()))
}
