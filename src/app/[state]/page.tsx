import { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { MapPin, ChevronRight, Search, Star } from 'lucide-react'
import { US_STATES, HVAC_SERVICES, SITE_URL } from '@/lib/constants'
import { buildOpenGraph } from '@/lib/og'
import { firstFit } from '@/lib/seo'
import { FAQSchema, BreadcrumbSchema, ItemListSchema } from '@/components/SchemaOrg'
import type { Contractor } from '@/lib/types'
import ContractorCard from '@/components/ContractorCard'
import InlineLinks, { plain } from '@/components/InlineLinks'
import { createAdminClient } from '@/lib/supabase/admin'
import { TRADE_KEY } from '@/lib/trade-scope'
import { CARD_COLUMNS } from '@/lib/contractor-fields'
import { citySlug } from '@/lib/slug'

// ISR: cache at the edge, refresh hourly (public service-role data only).
export const revalidate = 86400 // ponytail: 24h; Stripe webhook purges on paid-status changes

// ─── Types ───────────────────────────────────────────────────────────────────

interface Props {
  params: Promise<{ state: string }>
}

// ─── Helpers ─────────────────────────────────────────────────────────────────

function getStateData(stateSlug: string) {
  return US_STATES.find(
    (s) => s.name.toLowerCase().replace(/\s+/g, '-') === stateSlug
  ) || null
}

// ─── Data Fetching ───────────────────────────────────────────────────────────

type Firm = { slug: string; company_name: string; city: string }

// Cities with 3+ listings have an indexed page, so they get a link. Smaller towns
// are noindexed there, so their firms are linked straight from this page instead.
async function getStateListings(stateAbbr: string): Promise<{ cities: string[]; smallTownFirms: Firm[] }> {
  const db = createAdminClient()
  const firms: Firm[] = []

  // Supabase returns at most 1,000 rows a request; California is at 982.
  for (let from = 0; ; from += 1000) {
    const { data } = await db
      .from('contractors')
      .select('slug, company_name, city')
      .eq('trade', TRADE_KEY)
      .eq('state', stateAbbr)
      .neq('subscription_status', 'cancelled')
      .not('city', 'is', null)
      .order('slug')
      .range(from, from + 999)
    firms.push(...((data ?? []) as Firm[]))
    if (!data || data.length < 1000) break
  }

  const byCity = new Map<string, Firm[]>()
  for (const f of firms) {
    const key = citySlug(f.city)
    if (key) byCity.set(key, [...(byCity.get(key) ?? []), f])
  }

  const groups = [...byCity.values()]
  return {
    cities: groups.filter((g) => g.length >= 3).map((g) => g[0].city).sort(),
    smallTownFirms: groups.filter((g) => g.length < 3).flat().sort((x, y) => x.city.localeCompare(y.city)),
  }
}

async function getFeaturedContractors(stateAbbr: string): Promise<Contractor[]> {
  const db = createAdminClient()

  const { data } = await db
    .from('contractors')
    .select(CARD_COLUMNS)
    .eq('trade', TRADE_KEY)
    .eq('state', stateAbbr)
    .neq('subscription_status', 'cancelled')
    .order('is_verified', { ascending: false })
    .order('avg_rating', { ascending: false })
    .limit(6)

  return (data ?? []) as unknown as Contractor[]
}

// ─── Static Params ────────────────────────────────────────────────────────────

export async function generateStaticParams() {
  return US_STATES.map((s) => ({
    state: s.name.toLowerCase().replace(/\s+/g, '-'),
  }))
}

// ─── Metadata ─────────────────────────────────────────────────────────────────

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { state } = await params
  const stateObj = getStateData(state)
  if (!stateObj) return { title: 'Not Found' }

  return {
    // `absolute` skips the "| My HVAC Tech" template so the 60-char budget is real.
    title: {
      absolute: firstFit(
        60,
        `Commercial HVAC Contractors in ${stateObj.name} | My HVAC Tech`,
        `Commercial HVAC Contractors in ${stateObj.name}`,
      ),
    },
    description: firstFit(
      155,
      `Find top-rated commercial HVAC contractors in ${stateObj.name}. Compare Google reviews, request free quotes, and check each company's license before you hire.`,
      `Find top-rated commercial HVAC contractors in ${stateObj.name}. Compare Google reviews and request free quotes.`,
    ),
    alternates: { canonical: `${SITE_URL}/${state}` },
    openGraph: buildOpenGraph({
      title: `Commercial HVAC Contractors in ${stateObj.name}`,
      description: `Browse ${stateObj.name}'s best commercial HVAC companies. Compare Google reviews and request free quotes.`,
      path: `/${state}`,
    }),
  }
}

// ─── FAQ ─────────────────────────────────────────────────────────────────────

function getFAQ(stateName: string, stateAbbr: string) {
  return [
    {
      q: `How do I find a licensed commercial HVAC contractor in ${stateName}?`,
      a: `License rules for commercial HVAC work vary by state and sometimes by city. Use My HVAC Tech to compare contractors, ask for the license number, then check it with the ${stateAbbr} licensing board or your local building department. Always verify that the contractor carries general liability insurance and workers' compensation before signing a contract.`,
    },
    {
      q: `What should I expect to pay for commercial HVAC service in ${stateName}?`,
      a: `Prices that contractors publish online run from $360 to $2,130 a year to maintain one rooftop unit, depending on its size and the number of visits. Repairs and replacements depend on the equipment, roof access and wiring, so get written quotes from two or three ${stateName} companies. See [what commercial HVAC maintenance costs](/guides/commercial-hvac-maintenance) for the full price table.`,
    },
    {
      q: `Do commercial HVAC contractors in ${stateName} offer 24/7 emergency service?`,
      a: `Many commercial HVAC contractors in ${stateName} offer 24/7 emergency response, particularly those serving healthcare, food service, and data center clients. Use the "Emergency Service" filter on My HVAC Tech to find contractors that list after-hours service.`,
    },
    {
      q: `What commercial HVAC certifications should I look for in ${stateName}?`,
      a: `Look for NATE (North American Technician Excellence) certified technicians, which validates hands-on HVAC competency. For refrigerant handling, EPA Section 608 certification is federally required. Ask which state or local license the work requires in ${stateName}. Manufacturer certifications from Carrier, Trane, or Lennox indicate authorized service capability.`,
    },
  ]
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default async function StatePage({ params }: Props) {
  const { state } = await params
  const stateObj = getStateData(state)
  if (!stateObj) notFound()

  const [{ cities, smallTownFirms }, contractors] = await Promise.all([
    getStateListings(stateObj.abbr),
    getFeaturedContractors(stateObj.abbr),
  ])

  const faq = getFAQ(stateObj.name, stateObj.abbr)
  const serviceCategories = [
    { name: 'Repair', services: HVAC_SERVICES.filter(s => s.category === 'Repair') },
    { name: 'Installation', services: HVAC_SERVICES.filter(s => s.category === 'Installation') },
    { name: 'Maintenance', services: HVAC_SERVICES.filter(s => s.category === 'Maintenance') },
    { name: 'Emergency', services: HVAC_SERVICES.filter(s => s.category === 'Emergency') },
  ]

  return (
    <div className="min-h-screen bg-neutral-50">
      <FAQSchema items={faq.map(f => ({ question: f.q, answer: plain(f.a) }))} />
      {cities.length > 0 && (
        <ItemListSchema items={cities.map((city) => ({
          name: `${city}, ${stateObj.abbr}`,
          url: `${SITE_URL}/${state}/${citySlug(city)}`,
        }))} />
      )}
      <BreadcrumbSchema items={[
        { name: 'Home', url: SITE_URL },
        { name: stateObj.name, url: `${SITE_URL}/${state}` },
      ]} />

      {/* ── Hero ──────────────────────────────────────────────────────────── */}
      <section className="bg-white border-b border-neutral-200 py-12 px-4">
        <div className="max-w-5xl mx-auto">
          <nav className="flex items-center gap-1.5 text-xs text-neutral-400 mb-4" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-neutral-600 transition-colors">Home</Link>
            <ChevronRight size={12} aria-hidden="true" />
            <span className="text-neutral-700">{stateObj.name}</span>
          </nav>
          <h1 className="text-3xl md:text-4xl font-bold text-neutral-900 font-display mb-4">
            Commercial HVAC Contractors in {stateObj.name}
          </h1>
          <p className="text-lg text-neutral-600 max-w-3xl leading-relaxed">
            Browse {stateObj.name}&apos;s top-rated commercial HVAC companies. Whether you manage a single office building or a portfolio of industrial facilities, My HVAC Tech helps you compare contractors that work on commercial systems. Check each company&apos;s license and insurance before you hire.
          </p>
          <div className="flex flex-wrap gap-4 mt-6 text-sm text-neutral-600">
            <span className="flex items-center gap-1.5">
              <Star size={14} className="text-warning" aria-hidden="true" />
              Google reviews
            </span>
            <span className="flex items-center gap-1.5">
              <Search size={14} className="text-accent-500" aria-hidden="true" />
              Free to search and compare
            </span>
            <span className="flex items-center gap-1.5">
              <MapPin size={14} className="text-primary-500" aria-hidden="true" />
              Serving all of {stateObj.abbr}
            </span>
          </div>
        </div>
      </section>

      <div className="max-w-5xl mx-auto px-4 py-10">

        {/* ── Cities Grid ───────────────────────────────────────────────── */}
        {cities.length > 0 && (
          <section className="mb-12">
            <h2 className="text-xl font-semibold text-neutral-900 mb-5">
              Browse by City in {stateObj.name}
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
              {cities.map((city) => (
                  <Link
                    key={city}
                    href={`/${state}/${citySlug(city)}`}
                    className="flex items-center gap-2 bg-white border border-neutral-200 rounded-xl px-4 py-3 text-sm font-medium text-neutral-700 hover:border-primary-300 hover:text-primary-700 hover:bg-primary-50 transition-all group"
                  >
                    <MapPin size={13} className="text-neutral-400 group-hover:text-primary-500 shrink-0" aria-hidden="true" />
                    {city}
                  </Link>
              ))}
            </div>
          </section>
        )}

        {/* ── Featured Contractors ────────────────────────────────────── */}
        <section className="mb-12">
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-xl font-semibold text-neutral-900">
              Featured Contractors in {stateObj.name}
            </h2>
          </div>

          {contractors.length > 0 ? (
            <div className="space-y-3">
              {contractors.map((contractor) => (
                <ContractorCard key={contractor.id} contractor={contractor} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12 bg-white border border-neutral-200 rounded-xl">
              <Search size={32} className="mx-auto text-neutral-300 mb-3" aria-hidden="true" />
              <p className="text-neutral-600 font-medium mb-1">No contractors listed in {stateObj.name} yet</p>
              <p className="text-sm text-neutral-400">We&apos;re expanding our coverage. Check back soon.</p>
            </div>
          )}

          {contractors.length > 0 && (
            <div className="mt-4 text-center">
              <Link
                href={`/search?state=${stateObj.abbr}`}
                className="inline-flex items-center gap-2 bg-primary-500 text-white font-medium text-sm px-6 py-3 rounded-lg hover:bg-primary-600 transition-colors"
              >
                <Search size={15} aria-hidden="true" />
                Search All {stateObj.name} Contractors
              </Link>
            </div>
          )}
        </section>

        {/* ── Firms in towns too small for their own page ─────────────── */}
        {smallTownFirms.length > 0 && (
          <section className="mb-12">
            <h2 className="text-xl font-semibold text-neutral-900 mb-4">
              Contractors in Smaller {stateObj.name} Cities
            </h2>
            <ul className="grid sm:grid-cols-2 gap-x-8">
              {smallTownFirms.map((f) => (
                <li key={f.slug}>
                  <Link href={`/contractors/${f.slug}`} className="flex items-center min-h-11 py-1.5 text-sm text-primary-600 hover:text-primary-700 hover:underline">
                    <span>{f.company_name} <span className="text-neutral-600">in {f.city}</span></span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* ── Services in State ────────────────────────────────────────── */}
        <section className="mb-12">
          <h2 className="text-xl font-semibold text-neutral-900 mb-5">
            Commercial HVAC Services in {stateObj.name}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {serviceCategories.map(({ name, services }) => (
              <div key={name}>
                <h3 className="text-sm font-semibold text-neutral-500 uppercase tracking-wide mb-2">{name}</h3>
                <div className="space-y-1">
                  {services.map((svc) => (
                    <Link
                      key={svc.slug}
                      href={`/services/${svc.slug}`}
                      className="flex items-center gap-2 text-sm text-neutral-700 hover:text-primary-600 min-h-11 transition-colors"
                    >
                      <ChevronRight size={12} className="text-neutral-300 shrink-0" aria-hidden="true" />
                      {svc.name}
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ── FAQ ─────────────────────────────────────────────────────────── */}
        <section>
          <h2 className="text-xl font-semibold text-neutral-900 mb-5">
            Frequently Asked Questions — Commercial HVAC in {stateObj.name}
          </h2>
          <div className="space-y-4">
            {faq.map((item, i) => (
              <div key={i} className="bg-white border border-neutral-200 rounded-xl p-5">
                <h3 className="text-sm font-semibold text-neutral-900 mb-2">{item.q}</h3>
                <p className="text-sm text-neutral-600 leading-relaxed"><InlineLinks text={item.a} /></p>
              </div>
            ))}
          </div>
        </section>

      </div>
    </div>
  )
}
