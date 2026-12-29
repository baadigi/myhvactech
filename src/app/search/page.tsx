import { Metadata } from 'next'
import { Suspense } from 'react'
import { headers } from 'next/headers'
import { ChevronLeft, ChevronRight, ArrowRight, SearchX } from 'lucide-react'
import { SITE_NAME, HVAC_SERVICES, BUILDING_TYPES, SYSTEM_TYPES, US_STATES } from '@/lib/constants'
import type { SearchParams, Contractor } from '@/lib/types'
import ContractorCard from '@/components/ContractorCard'
import SearchBar from '@/components/SearchBar'
import SearchFilters, { SortSelect } from '@/components/SearchFilters'
import { boxAround, cityCenter, milesBetween, pageWindow } from '@/lib/search-geo'
import Link from 'next/link'
import { createAdminClient } from '@/lib/supabase/admin'
import { TRADE_KEY } from '@/lib/trade-scope'

// ─── Helpers ─────────────────────────────────────────────────────────────────

/** Try to resolve a location string to { city?, state? } */
function parseLocation(input: string): { city?: string; state?: string } {
  const trimmed = input.trim()
  if (!trimmed) return {}

  // Check if the input is a state name or abbreviation
  const stateMatch = US_STATES.find(
    (s) =>
      s.abbr.toLowerCase() === trimmed.toLowerCase() ||
      s.name.toLowerCase() === trimmed.toLowerCase()
  )
  if (stateMatch) {
    return { state: stateMatch.abbr }
  }

  // Check for "City, ST" or "City, State" patterns
  const commaMatch = trimmed.match(/^(.+?),\s*(.+)$/)
  if (commaMatch) {
    const cityPart = commaMatch[1].trim()
    const statePart = commaMatch[2].trim()
    const stateFromPart = US_STATES.find(
      (s) =>
        s.abbr.toLowerCase() === statePart.toLowerCase() ||
        s.name.toLowerCase() === statePart.toLowerCase()
    )
    return {
      city: cityPart,
      state: stateFromPart?.abbr || undefined,
    }
  }

  // Default: treat as city name
  return { city: trimmed }
}

/** Keep only the values we offer, so a hand-typed URL can't break the query or the labels. */
function pick(param: string | undefined, options: readonly { value: string; label: string }[]) {
  const asked = param?.split(',') ?? []
  return options.filter((o) => asked.includes(o.value))
}

// ─── Types ───────────────────────────────────────────────────────────────────

interface Props {
  searchParams: Promise<SearchParams & {
    sort?: string
    minRating?: string
    emergency?: string
    radius?: string
    buildingType?: string
    systemType?: string
    serviceAgreement?: string
    multiSite?: string
  }>
}

// ─── Metadata ────────────────────────────────────────────────────────────────

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const params = await searchParams
  const city = params.city ? ` in ${params.city}` : ''
  const query = params.q ? ` — ${params.q}` : ''

  return {
    title: `Commercial HVAC Contractors${city}${query} | ${SITE_NAME}`,
    description: `Search and compare commercial HVAC contractors${city}. Filter by building type, system, service, and more. Read reviews and request free quotes.`,
    robots: { index: false, follow: true },
  }
}

// Only what ContractorCard shows. Full rows are ~15 KB each, all of it shipped to
// the browser; that made the page 500 KB and caused hydration errors on slow loads.
const CARD_COLUMNS =
  'id, slug, company_name, city, state, phone, logo_url, short_description, description, google_editorial_summary, google_rating, google_review_count, avg_rating, review_count, system_types, emergency_response_minutes, offers_24_7, offers_service_agreements, multi_site_coverage, is_featured, is_verified'

// ─── Pagination link ─────────────────────────────────────────────────────────

function PageLink({ href, label, children }: { href: string | null; label: string; children: React.ReactNode }) {
  const look = 'inline-flex items-center gap-1 px-3 py-2 rounded-lg border text-sm'
  return href ? (
    <Link href={href} prefetch={false} aria-label={label} className={`${look} border-neutral-200 text-neutral-700 hover:bg-neutral-50 transition-colors`}>
      {children}
    </Link>
  ) : (
    <span aria-hidden="true" className={`${look} bg-neutral-100 border-transparent text-neutral-500`}>
      {children}
    </span>
  )
}

// ─── Page ────────────────────────────────────────────────────────────────────

export default async function SearchPage({ searchParams }: Props) {
  const params = await searchParams
  const rawCity = params.city || ''
  const rawState = params.state || ''
  const q = params.q || ''
  const currentPage = Math.max(1, parseInt(params.page || '1', 10) || 1)
  const pageSize = 20
  const sort = params.sort || 'relevance'

  // ── Geo detection via Vercel headers ───────────────────────
  const headersList = await headers()
  const geoCity = headersList.get('x-vercel-ip-city') || ''
  const geoRegion = headersList.get('x-vercel-ip-country-region') || ''

  // ── Parse the location input smartly ────────────────────────
  const parsed = parseLocation(rawCity)
  let city = parsed.city || ''
  let state = parsed.state || rawState || ''

  const supabase = createAdminClient()

  // A city typed into the "what do you need?" box ("Dallas") used to be text-searched
  // against descriptions inside the geo-detected state — 1 irrelevant result, instant
  // back-button. If q resolves to a real location, treat it as the location.
  const qLower = q.toLowerCase().trim()
  const qIsService =
    !!qLower &&
    HVAC_SERVICES.some(
      (svc) =>
        svc.name.toLowerCase() === qLower ||
        svc.slug === qLower.replace(/\s+/g, '-') ||
        qLower.includes(svc.name.toLowerCase()) ||
        svc.name.toLowerCase().includes(qLower)
    )
  let qIsLocation = false
  if (qLower && !qIsService && !city && !state) {
    const asLoc = parseLocation(q)
    if (asLoc.state && !asLoc.city) {
      state = asLoc.state
      qIsLocation = true
    } else if (asLoc.city) {
      const { count: cityHits } = await supabase
        .from('contractors')
        .select('id', { count: 'exact', head: true })
        .eq('trade', TRADE_KEY)
        .ilike('city', asLoc.city)
      if ((cityHits ?? 0) > 0) {
        city = asLoc.city
        state = asLoc.state || ''
        qIsLocation = true
      }
    }
  }

  // If user provided no location at all, fall back to geo-detected state
  const useGeoFallback = !city && !state && !rawCity && !rawState
  const effectiveState = state || (useGeoFallback ? geoRegion : '')
  const effectiveCity = city
  const geoFallbackCity = useGeoFallback ? decodeURIComponent(geoCity) : ''

  // Display label for the location
  const locationLabel = effectiveCity
    ? `${effectiveCity}${effectiveState ? ', ' + effectiveState : ''}`
    : effectiveState
      ? US_STATES.find(s => s.abbr === effectiveState)?.name || effectiveState
      : geoFallbackCity
        ? `${geoFallbackCity} area`
        : ''

  // ── Radius search ──────────────────────────────────────────
  // Centre = the middle of the city's own listings, so no geocoding service is needed.
  let center = null
  if (effectiveCity) {
    let cityQuery = supabase
      .from('contractors')
      .select('state, google_lat, google_lng')
      .eq('trade', TRADE_KEY)
      .ilike('city', effectiveCity)
      .not('google_lat', 'is', null)
      .not('google_lng', 'is', null)
      .limit(500)
    if (effectiveState) cityQuery = cityQuery.ilike('state', effectiveState)
    center = cityCenter((await cityQuery).data ?? [])
  }
  const askedRadius = parseInt(params.radius || '', 10)
  const radius = center && [10, 25, 50, 100].includes(askedRadius) ? askedRadius : 0

  // ── Filters ────────────────────────────────────────────────
  const buildingTypes = pick(params.buildingType, BUILDING_TYPES)
  const systemTypes = pick(params.systemType, SYSTEM_TYPES)
  const minRating = params.minRating === '4' || params.minRating === '4.5' ? params.minRating : ''
  const hasFilters =
    buildingTypes.length > 0 ||
    systemTypes.length > 0 ||
    !!minRating ||
    [params.emergency, params.serviceAgreement, params.multiSite].includes('true')

  // Admin client bypasses RLS
  const search = (columns: string) => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    let query: any = supabase
      .from('contractors')
      .select(columns, { count: 'exact' })
      .eq('trade', TRADE_KEY)
      .neq('subscription_status', 'cancelled')

    if (center && radius) {
      const box = boxAround(center, radius)
      query = query
        .gte('google_lat', box.minLat)
        .lte('google_lat', box.maxLat)
        .gte('google_lng', box.minLng)
        .lte('google_lng', box.maxLng)
    } else {
      if (effectiveCity) query = query.ilike('city', effectiveCity)
      if (effectiveState) query = query.ilike('state', effectiveState)
    }

    // Text search only when q is neither a known service nor a location (both already applied)
    if (q && !qIsService && !qIsLocation) {
      const safeQ = q.replace(/[,()*]/g, ' ').trim() // these break PostgREST `or` syntax
      if (safeQ) {
        query = query.or(
          `company_name.ilike.%${safeQ}%,description.ilike.%${safeQ}%,short_description.ilike.%${safeQ}%`
        )
      }
    }

    if (params.emergency === 'true') query = query.eq('offers_24_7', true)
    if (params.serviceAgreement === 'true') query = query.eq('offers_service_agreements', true)
    if (params.multiSite === 'true') query = query.eq('multi_site_coverage', true)
    // Same rating the card shows: Google's, or our own when there is no Google rating
    if (minRating) {
      query = query.or(
        `google_rating.gte.${minRating},and(google_rating.is.null,avg_rating.gte.${minRating})`
      )
    }
    if (buildingTypes.length) query = query.overlaps('building_types_served', buildingTypes.map((o) => o.value))
    if (systemTypes.length) query = query.overlaps('system_types', systemTypes.map((o) => o.value))

    if (sort === 'rating') {
      query = query
        .order('google_rating', { ascending: false, nullsFirst: false })
        .order('google_review_count', { ascending: false, nullsFirst: false })
    } else if (sort === 'reviews') {
      query = query.order('google_review_count', { ascending: false, nullsFirst: false })
    } else {
      query = query.order('is_verified', { ascending: false }).order('company_name', { ascending: true })
    }
    return query.order('id') // tie-breaker, so no listing repeats or goes missing between pages
  }

  // ── Fetch one page ─────────────────────────────────────────
  const from = (currentPage - 1) * pageSize
  let contractors: Contractor[] = []
  let totalResults = 0

  if (center && radius) {
    // The database narrows to a box; the exact circle and "nearest" are worked out here.
    // ponytail: capped at 1,000 rows by the API; move to a PostGIS function if one
    // metro area ever gets near that.
    const { data, error } = await search('id, google_lat, google_lng')
    if (error) console.error('search radius query failed', error)
    const near = ((data ?? []) as { id: string; google_lat: number; google_lng: number }[])
      .map((c) => ({ id: c.id, miles: milesBetween(center, { lat: c.google_lat, lng: c.google_lng }) }))
      .filter((c) => c.miles <= radius)
    if (sort === 'distance') near.sort((a, b) => a.miles - b.miles)
    totalResults = near.length
    const ids = near.slice(from, from + pageSize).map((c) => c.id)
    if (ids.length) {
      const { data: rows, error: rowsError } = await supabase.from('contractors').select(CARD_COLUMNS).in('id', ids)
      if (rowsError) console.error('search radius rows failed', rowsError)
      contractors = ((rows ?? []) as unknown as Contractor[]).sort((a, b) => ids.indexOf(a.id) - ids.indexOf(b.id))
    }
  } else {
    const { data, count, error } = await search(CARD_COLUMNS).range(from, from + pageSize - 1)
    if (error) console.error('search query failed', error)
    contractors = (data ?? []) as unknown as Contractor[]
    totalResults = count ?? 0
  }

  const totalPages = Math.ceil(totalResults / pageSize)
  const pageHref = (page: number) => {
    const next = new URLSearchParams(
      Object.entries(params).filter((e): e is [string, string] => typeof e[1] === 'string')
    )
    next.set('page', String(page))
    return `/search?${next}`
  }

  return (
    <div className="min-h-screen bg-neutral-50">
      {/* ── Compact Search Bar Header ─────────────────────────────────────── */}
      <div className="bg-white border-b border-neutral-200 px-4 py-3">
        <div className="max-w-7xl mx-auto">
          <h1 className="sr-only">
            Commercial HVAC Contractors{rawCity ? ` in ${rawCity}` : ''}
          </h1>
          <SearchBar
            variant="compact"
            defaultQuery={qIsLocation ? '' : params.q || ''}
            defaultCity={qIsLocation ? locationLabel : rawCity || (useGeoFallback ? geoFallbackCity : '')}
          />
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-6">
        {/* Lets React wait for this part if the page is still downloading; without it,
            hydration fails and the whole page is redrawn. */}
        <Suspense fallback={<div className="min-h-screen" />}>
        <div className="flex flex-col lg:flex-row gap-6">

          {/* ── Sidebar Filters ───────────────────────────────────────────── */}
          <aside className="w-full lg:w-64 shrink-0">
            <SearchFilters totalResults={totalResults} canSearchByRadius={!!center} />
          </aside>

          {/* ── Main Results ──────────────────────────────────────────────── */}
          <div className="flex-1 min-w-0">

            {/* ── CTA Banner ────────────────────────────────────────────────── */}
            <div className="mb-4 bg-primary-600 rounded-xl px-4 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <p className="text-sm font-semibold text-white">Need quotes fast?</p>
                <p className="text-xs text-primary-100 mt-0.5">
                  Describe your property and we&apos;ll follow up by email.
                </p>
              </div>
              <Link
                href="/get-quotes"
                className="inline-flex items-center gap-1.5 shrink-0 px-4 py-2 rounded-lg bg-white text-primary-700 text-sm font-semibold hover:bg-primary-50 transition-colors"
              >
                Get Free Quotes
                <ArrowRight size={14} aria-hidden="true" />
              </Link>
            </div>

            {/* Results header */}
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 mb-4">
              <div>
                <p className="text-sm text-neutral-500" aria-live="polite">
                  <span className="font-semibold text-neutral-900">{totalResults} contractor{totalResults !== 1 ? 's' : ''}</span>
                  {locationLabel ? (
                    <>{' '}found {radius ? `within ${radius} miles of` : 'in'}{' '}<span className="font-semibold text-neutral-900">{locationLabel}</span></>
                  ) : q ? (
                    <>{' '}matching{' '}<span className="font-semibold text-neutral-900">&ldquo;{q}&rdquo;</span></>
                  ) : (
                    <>{' '}found</>
                  )}
                  {q && locationLabel && !qIsLocation ? (
                    <>{' '}for{' '}<span className="font-semibold text-neutral-900">&ldquo;{q}&rdquo;</span></>
                  ) : null}
                </p>
                {useGeoFallback && effectiveState && (
                  <p className="text-xs text-primary-600 mt-1">
                    Showing results near your location
                  </p>
                )}
                {(buildingTypes.length > 0 || systemTypes.length > 0) && (
                  <p className="text-xs text-neutral-500 mt-1">
                    Showing contractors that list{' '}
                    <span className="font-medium text-neutral-700">
                      {[buildingTypes, systemTypes]
                        .filter((group) => group.length > 0)
                        .map((group) => group.map((o) => o.label).join(' or '))
                        .join(', plus ')}
                    </span>
                    . Many contractors haven&apos;t added these details yet.
                  </p>
                )}
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <label htmlFor="sort-select" className="text-sm text-neutral-600 whitespace-nowrap">
                  Sort by:
                </label>
                <SortSelect canSortByDistance={radius > 0} />
              </div>
            </div>

            {/* Contractor list */}
            {contractors.length === 0 ? (
              <div className="text-center py-16">
                <SearchX size={48} className="mx-auto text-neutral-300 mb-4" />
                <h3 className="text-lg font-semibold text-neutral-800 mb-1">No contractors found</h3>
                <p className="text-sm text-neutral-500 max-w-md mx-auto">
                  {hasFilters
                    ? `No contractors${locationLabel ? ` ${radius ? `within ${radius} miles of` : 'in'} ${locationLabel}` : ''} match these filters. Try removing one.`
                    : locationLabel
                    ? `We don't have any contractors listed in ${locationLabel} yet. Try a nearby city or broaden your search.`
                    : 'Try searching for a specific city or state name.'}
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {contractors.map((contractor) => (
                  <ContractorCard key={contractor.id} contractor={contractor} />
                ))}
              </div>
            )}

            {/* Pagination */}
            {totalPages > 1 && (
              <nav aria-label="Search result pages" className="mt-8 flex flex-wrap items-center justify-center gap-1">
                <PageLink href={currentPage > 1 ? pageHref(currentPage - 1) : null} label="Previous page">
                  <ChevronLeft size={15} aria-hidden="true" />
                  Previous
                </PageLink>

                {pageWindow(currentPage, totalPages).map((page) => (
                  <Link
                    key={page}
                    href={pageHref(page)}
                    prefetch={false}
                    className={`w-9 h-9 rounded-lg text-sm font-medium transition-colors inline-flex items-center justify-center ${
                      page === currentPage
                        ? 'bg-primary-500 text-white'
                        : 'border border-neutral-200 text-neutral-700 hover:bg-neutral-50'
                    }`}
                    aria-label={`Page ${page}`}
                    aria-current={page === currentPage ? 'page' : undefined}
                  >
                    {page}
                  </Link>
                ))}

                <PageLink href={currentPage < totalPages ? pageHref(currentPage + 1) : null} label="Next page">
                  Next
                  <ChevronRight size={15} aria-hidden="true" />
                </PageLink>
              </nav>
            )}
          </div>

          {/* ── Map (desktop) ──────────────────────────────────────────────── */}
          <div className="hidden xl:block w-80 shrink-0">
            <div className="sticky top-6">
              <div className="rounded-xl h-[520px] overflow-hidden border border-neutral-200 shadow-sm">
                <iframe
                  title="Contractor locations"
                  src={`https://maps.google.com/maps?q=commercial+hvac+${encodeURIComponent(effectiveCity || geoFallbackCity)}+${encodeURIComponent(effectiveState)}&z=11&output=embed`}
                  className="w-full h-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
            </div>
          </div>

        </div>
        </Suspense>
      </div>
    </div>
  )
}
