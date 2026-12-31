'use client'

import Link from 'next/link'
import Image from 'next/image'
import CutawayScroll from '@/components/home/CutawayScroll'
import { BUILDING_SVG } from '@/components/home/building-svg'
import { PER_TON } from '@/lib/hvac-cost'
import { citySlug, stateSlug } from '@/lib/slug'
import type { getDirectoryStats, HomeFirm } from '@/lib/home-data'

const usd = (n: number) => `$${n.toLocaleString('en-US')}`
const perTon = (key: string) => `${usd(PER_TON[key][0])}–${usd(PER_TON[key][1])}`

const SYSTEMS = [
  {
    id: 'rtu', cost: 'rtu', where: 'Roof', name: 'Packaged rooftop units', slug: 'rooftop-unit-service',
    text: 'Self-contained units on the roof, ducted down to each floor. Common on retail, offices and warehouses.',
  },
  {
    id: 'vrf', cost: 'vrf', where: 'Floors', name: 'VRF / VRV systems', slug: 'vrf-vrv-systems',
    text: 'Refrigerant piped to indoor units, zoned floor by floor. Suits buildings with mixed tenants and hours.',
  },
  {
    id: 'chw', cost: 'chilled_water', where: 'Plant room', name: 'Chilled water / chillers', slug: 'chiller-repair-maintenance',
    text: 'A central plant sends chilled water to air handlers. Common in large offices, campuses and healthcare.',
  },
]

const SYSTEM_LABELS: Record<string, string> = {
  rtu: 'rooftop units', vrf: 'VRF', chilled_water: 'chilled water', split_system: 'split systems', boiler: 'boilers',
  heat_pump: 'heat pumps', ahu: 'air handlers', cooling_tower: 'cooling towers', ptac: 'PTAC', geothermal: 'geothermal',
}

const CRITERIA = [
  ['Response time', 'Ask how fast a technician is on site for a failed unit, and get it written into the agreement.'],
  ['After-hours cover', 'Ask who answers at night and on weekends, and what the after-hours rate is.'],
  ['Agreement scope', 'List what each visit includes: filters, belts, coils, controls, refrigerant and labor.'],
  ['Multi-site coverage', 'For a portfolio, ask which addresses they serve with their own technicians and how they report by site.'],
  ['Equipment experience', 'Match their recent work to your systems: rooftop units, VRF, chillers, boilers, controls.'],
  ['License check', 'Look up the company’s license with your state board before you hire. Do not rely on a listing.'],
]

interface Props {
  place: { city: string; state: string } | null
  stats: Awaited<ReturnType<typeof getDirectoryStats>> | null
  firms: HomeFirm[]
  services: { slug: string; name: string; image: string | null }[]
}

/** A client component on purpose: React then gets a few KB of props instead of the whole page a
 *  second time. The bigger version failed hydration on slow connections (React error 418). */
export default function HomeView({ place, stats, firms, services }: Props) {
  const isLocal = !!place && firms.length > 0 && firms[0].miles !== null
  const listed = stats && `${stats.total.toLocaleString('en-US')} live listings in ${stats.cityCount} cities`
  const repairSearch = `/search?${new URLSearchParams({ q: 'Commercial HVAC Repair', ...(isLocal && { city: place.city, state: place.state }) })}`

  return (
    <div className="home">
      <section className="hero" aria-labelledby="hero-heading">
        <div className="photo">
          <Image
            src="/images/hero.webp"
            alt="Technician checking rooftop HVAC units beside an office building at sunset"
            width={1600}
            height={905}
            sizes="100vw"
            priority
          />
        </div>
        <div className="wrap">
          <div className="copy">
            <h1 id="hero-heading">
              Find <em>commercial HVAC</em> contractors for your facility
            </h1>
            <p className="lede">
              For property and facility managers. Search by service and city, and read Google reviews before you call.
            </p>
            <form className="search" role="search" action="/search" method="get" aria-label="Search for HVAC contractors">
              <div className="q">
                <label htmlFor="home-q">What do you need?</label>
                <input id="home-q" name="q" placeholder="Service, e.g. AC repair" list="home-services" autoComplete="off" />
              </div>
              <div>
                <label htmlFor="home-city">City, state or ZIP</label>
                <input id="home-city" name="city" placeholder="City or ZIP" />
              </div>
              <button className="btn" type="submit">Search</button>
            </form>
            <datalist id="home-services">
              {services.map((s) => <option key={s.slug} value={s.name} />)}
            </datalist>
            <div className="paths">
              <Link href={repairSearch} prefetch={false}><b>Unit down</b><span>Find repair firms</span></Link>
              <Link href="/get-quotes"><b>Plan maintenance</b><span>For one building or several</span></Link>
            </div>
            <p className="free">Free for property and facility managers.</p>
          </div>
        </div>
      </section>

      <section className="answer" aria-labelledby="answer-heading">
        <div className="wrap">
          <h2 id="answer-heading">What does a commercial HVAC contractor do, and how do you choose one?</h2>
          <p>
            A commercial HVAC contractor installs, repairs and maintains rooftop units, VRF systems, chillers and boilers in
            business buildings. To choose one, match their equipment experience to your building, ask about response time and
            after-hours cover, compare what each agreement includes, and check the license.
            {listed && ` My HVAC Tech has ${listed}.`}
          </p>
        </div>
      </section>

      {firms.length > 0 && (
        <section className="block tint" id="local" aria-labelledby="local-heading">
          <div className="wrap">
            <div className="shead">
              <div>
                <h2 id="local-heading">
                  {isLocal ? `Commercial HVAC contractors near ${place.city}, ${place.state}` : 'Commercial HVAC contractors with Google reviews'}
                </h2>
                <p>
                  {isLocal
                    ? `Rated 4 stars or higher from at least 5 Google reviews, nearest first. Distances from ${place.city} are approximate.`
                    : 'Rated 4 stars or higher from at least 5 Google reviews. Search your city to see firms near you.'}
                </p>
              </div>
              <Link className="more" href="/search">View all contractors</Link>
            </div>
            <ul>
              {firms.map((f) => {
                const name = f.company_name
                const systems = (f.system_types ?? []).slice(0, 4).map((s) => SYSTEM_LABELS[s]).filter(Boolean)
                return (
                  <li className="firm" key={f.id}>
                    <p className="mi">{f.miles !== null && <><b>{f.miles.toFixed(1)}</b> mi</>}</p>
                    <div className="who">
                      <h3><Link href={`/contractors/${f.slug}`}>{name}</Link></h3>
                      <p>{f.city}, {f.state}</p>
                      {systems.length > 0 && <p className="has">Listed for {systems.join(', ')}</p>}
                    </div>
                    <p className="rate">
                      <span className="stars" style={{ '--r': `${f.google_rating * 20}%` } as React.CSSProperties} aria-hidden="true">★★★★★</span>
                      <span><b>{Number(f.google_rating).toFixed(1)}</b> from {f.google_review_count.toLocaleString('en-US')} Google reviews</span>
                    </p>
                    <a className="tel" href={`tel:${f.phone.replace(/[^\d+]/g, '')}`} aria-label={`Call ${name}, ${f.phone}`}>{f.phone}</a>
                    <Link className="btn line" href="/get-quotes" aria-label={`Request quotes, starting from ${name}`}>Request quotes</Link>
                  </li>
                )
              })}
            </ul>
            <p className="lic">
              Systems come from our directory data, so confirm when you call. Check each company’s license with your state before hiring.
            </p>
          </div>
        </section>
      )}

      <section className="cut" id="cut" aria-labelledby="cut-heading">
        <div className="stage">
          <div className="panel">
            <h2 id="cut-heading">Roof to plant room</h2>
            <p className="sub">Which system does your building run? It changes who you should call and what replacement may cost.</p>
            <ul>
              {SYSTEMS.map((s) => (
                <li className="stop" data-s={s.id} key={s.id}>
                  <Link href={`/services/${s.slug}`}>
                    <span className="where">{s.where}</span>
                    <span className="name">{s.name}</span>
                    <span className="price"><b>{perTon(s.cost)}</b> per ton installed</span>
                    <span className="desc">{s.text}</span>
                    <span className="go">Find contractors</span>
                  </Link>
                </li>
              ))}
            </ul>
            <p className="fine">
              Planning ranges for installed cost, not quotes. The drawing is illustrative: most buildings have one or two of these systems.
            </p>
            <a className="skipcut" href="#services">Skip to services</a>
          </div>
          <div className="view" dangerouslySetInnerHTML={{ __html: BUILDING_SVG }} />
        </div>
        <CutawayScroll />
      </section>

      <section className="block" id="services" aria-labelledby="services-heading">
        <div className="wrap">
          <div className="shead">
            <h2 id="services-heading">Browse by commercial HVAC service</h2>
            <Link className="more" href="/services">View all services</Link>
          </div>
          <ul className="tiles">
            {services.slice(0, 6).map((s) => {
              return (
                <li key={s.slug}>
                  <Link href={`/services/${s.slug}`}>
                    {s.image && <Image src={s.image} alt="" width={600} height={450} sizes="(max-width: 760px) 50vw, 400px" />}
                    <span>{s.name}</span>
                  </Link>
                </li>
              )
            })}
          </ul>
        </div>
      </section>

      <section className="block tint" aria-labelledby="cost-heading">
        <div className="wrap cost">
          <div className="intro">
            <h2 id="cost-heading">What does commercial HVAC cost?</h2>
            <p>
              Planning ranges for installed cost (equipment and labor) per ton. They are not quotes. Your price depends on the
              building, system and site.
            </p>
            <Link className="btn" href="/resources/commercial-hvac-cost-calculator">Estimate your project cost</Link>
          </div>
          <div>
            <ul>
              {SYSTEMS.map((s) => {
                const [low, high] = PER_TON[s.cost]
                return (
                  <li key={s.id}>
                    <div className="cl"><h3>{s.name}</h3><p><b>{perTon(s.cost)}</b> per ton</p></div>
                    <div className="track" aria-hidden="true"><i style={{ left: `${low / 80}%`, width: `${(high - low) / 80}%` }} /></div>
                  </li>
                )
              })}
            </ul>
            <p className="scale" aria-hidden="true"><span>$0</span><span>$2,000</span><span>$4,000</span><span>$6,000</span><span>$8,000 per ton</span></p>
          </div>
        </div>
      </section>

      <section className="block" aria-labelledby="compare-heading">
        <div className="wrap">
          <div className="shead">
            <div>
              <h2 id="compare-heading">How to compare commercial HVAC contractors</h2>
              <p>Ask every company the same six things, and get the answers in writing.</p>
            </div>
            <Link className="more" href="/resources/commercial-hvac-contractor-checklist">Open the contractor checklist</Link>
          </div>
          <dl className="crit">
            {CRITERIA.map(([term, text]) => <div key={term}><dt>{term}</dt><dd>{text}</dd></div>)}
          </dl>
          <p className="after">
            Planning ahead? Build a <Link href="/resources/commercial-hvac-maintenance-plan">commercial HVAC maintenance plan</Link> for
            your building, or see <Link href="/guides/commercial-hvac-maintenance">what commercial HVAC maintenance costs</Link>.
          </p>
        </div>
      </section>

      {stats && (
        <section className="block tint" aria-labelledby="cities-heading">
          <div className="wrap">
            <div className="shead">
              <div><h2 id="cities-heading">Find contractors by city</h2><p>{listed}. These are the largest.</p></div>
            </div>
            <ul className="cities">
              {stats.top.map((c) => (
                <li key={`${c.city}-${c.state}`}>
                  <Link href={`/${stateSlug(c.state)}/${citySlug(c.city)}`}>
                    <span className="c">{c.city}</span><span className="s">{c.state}</span><span className="n"><b>{c.count}</b> listings</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <section className="block" aria-labelledby="how-heading">
        <div className="wrap">
          <h2 id="how-heading">How it works</h2>
          <ol className="steps">
            <li><h3>Describe your property</h3><p>Building type, square footage, system type and what you need: repair, replacement, new install or a service agreement.</p></li>
            <li><h3>We review it</h3><p>Our team reads your request, looks for contractors near you who fit, and follows up by email.</p></li>
            <li><h3>Compare and choose</h3><p>Weigh services, systems and Google reviews. Check the license, then hire.</p></li>
          </ol>
        </div>
      </section>

      <section className="block dark" aria-labelledby="cta-heading">
        <div className="wrap close">
          <div>
            <h2 id="cta-heading">Tell us about your building</h2>
            <p>Describe the property once. We look for commercial HVAC contractors who fit and follow up by email, at no cost to you.</p>
          </div>
          <Link className="btn" href="/get-quotes">Request quotes</Link>
          <p className="owner">Are you a commercial HVAC contractor? <Link href="/for-contractors">List your business</Link></p>
        </div>
      </section>
    </div>
  )
}
