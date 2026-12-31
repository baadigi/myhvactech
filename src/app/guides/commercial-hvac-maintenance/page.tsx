import Link from 'next/link'
import GuidePage, { guideLink, guideMetadata, type GuideContent } from '@/components/GuidePage'

const A = ({ href, children }: { href: string; children: string }) => <Link href={href} className={guideLink}>{children}</Link>
const X = ({ href, children }: { href: string; children: string }) => (
  <a href={href} target="_blank" rel="noopener" className={guideLink}>{children}</a>
)

const NREL = 'https://www.osti.gov/servlets/purl/2589168'
const PNNL = 'https://www.pnnl.gov/projects/om-best-practices/unitary-hvac-equipment'
const PNNL_SAVINGS = 'https://www.pnnl.gov/projects/om-best-practices/maintenance-approaches'
const EPA = 'https://www.epa.gov/system/files/documents/2026-01/er-r-fact-sheet-leak-repair-2026-01-13_1.pdf'
const DOE_LIFE = 'https://betterbuildingssolutioncenter.energy.gov/sites/default/files/attachments/ARC_Business_Case.pdf'
const S180 = 'https://www.ashrae.org/File%20Library/Technical%20Resources/Bookstore/previews_2016639_pre.pdf'

const content: GuideContent = {
  slug: 'commercial-hvac-maintenance',
  title: 'Commercial HVAC Maintenance: Cost & Checklist',
  description: 'What does commercial HVAC maintenance cost? About $360 to $2,130 a year per rooftop unit, from published US contractor prices. See what each visit covers.',
  h1: 'Commercial HVAC maintenance: what it includes and what it costs',
  answer: 'Commercial HVAC maintenance is the scheduled inspection, cleaning and testing of a building’s heating and cooling equipment. Contractors that publish their prices charge about $360 to $2,130 a year for one rooftop unit. Filters and coils need checking every quarter, belts and controls twice a year, and compressors once a year.',
  byline: 'We opened every price page and source listed here ourselves on December 31, 2026.',
  cover: {
    src: '/images/services/commercial-hvac-maintenance.webp',
    alt: 'Technician in a hard hat servicing an open rooftop HVAC unit on a commercial building',
  },
  published: '2026-12-31',
  sections: [
    {
      h2: 'How much does commercial HVAC maintenance cost?',
      intro: (
        <p>
          One rooftop unit runs about $360 to $2,130 a year on a maintenance plan. Size, number of visits and region explain most of
          the spread. Plans that also cover repairs cost more, and several units on one roof cost less each. Most contractors do not publish prices, so these seven are examples and
          not a national average.
        </p>
      ),
      table: {
        head: ['Contractor', 'Where', 'Published price', 'What it covers'],
        rows: [
          [<X key="s" href="https://westernmechanicalcontrols.com/blog/commercial-hvac-preventative-maintenance-cost">Western Mechanical Controls</X>, 'Puget Sound, WA', '$990 to $1,360 a year for a unit under 7.5 tons; $1,550 to $2,130 for 7.5 tons and up', 'Usually 4 visits. Filters, belts and parts are extra.'],
          [<X key="s" href="https://getairmax.com/service-plans">Airmax</X>, 'Stamford, CT', '$360 to $620 basic, $620 to $1,030 standard, $1,030 to $1,545 premium, for a 5 to 15 ton unit', 'Quarterly visits.'],
          [<X key="s" href="https://www.callerics.com/services/commercial-maintenance-contracts.html">Eric’s Home Services</X>, 'Dallas-Fort Worth, TX', '$360 to $520 with 2 visits, $520 to $780 with 4 visits, for one 3 to 5 ton unit', '$200 to $280 per unit with 4 or more units.'],
          [<X key="s" href="https://adelinacontracting.com/blog/commercial-hvac-maintenance-contract-guide">Adelina Contracting</X>, 'Maryland, DC and Northern Virginia', '$400 to $750 for a 5 to 10 ton unit; $700 to $1,200 for 15 to 25 tons', 'Quarterly visits. Also quoted as $80 to $150 per ton.'],
          [<X key="s" href="https://genmechhvac.com/maintenance-agreements/commercial-warranty-coverage/">GENMECH</X>, 'Midland, TX', '$85 per ton a year, $450 minimum per unit', '2 visits with filters. $185 per ton adds repairs; $325 per ton adds full coverage including compressors.'],
          [<X key="s" href="https://bestieshvac.com/pricing.html">Besties HVAC</X>, 'Denver, CO', 'From $45 a month per unit', 'Quarterly visits with filters and belts.'],
          [<X key="s" href="https://www.mandrhvac.com/blog/commercial-hvac-maintenance-pricing-guide/">M&R Air Conditioning</X>, 'Pinellas County, FL', '$500 to $1,200 a year for a small building with 1 or 2 units', 'Or $0.14 to $0.22 per square foot a year.'],
        ],
      },
      after: (
        <p>
          For a figure based on your own building, use <A href="/resources/commercial-hvac-cost-calculator">the commercial HVAC cost calculator</A>,
          then ask two or three contractors to quote the same task list.
        </p>
      ),
    },
    {
      h2: 'What does commercial HVAC maintenance include?',
      intro: (
        <p>
          For rooftop units, the National Renewable Energy Laboratory’s <X href={NREL}>2025 maintenance guide</X> sets out these tasks,
          adapted from ANSI/ASHRAE/ACCA Standard 180, the US standard for commercial HVAC inspection and maintenance.
        </p>
      ),
      table: {
        head: ['How often', 'What gets checked'],
        rows: [
          ['Every 3 months', 'Air filters, coils, gas burner, condensate drain and P-trap'],
          ['Every 6 months', 'Belts, controls and safety interlocks'],
          ['Every year', 'Compressor, economizer and dampers, ductwork, fans and bearings, and a refrigerant leak check'],
        ],
      },
      after: (
        <p>
          Chillers, boilers and cooling towers need their own task lists. Read <A href="/blog/chiller-maintenance-protecting-your-largest-hvac-investment">our
          chiller maintenance guide</A> for a central plant, or build a list for your equipment with <A href="/resources/commercial-hvac-maintenance-plan">the
          maintenance plan builder</A>.
        </p>
      ),
    },
    {
      h2: 'How often should a commercial HVAC system be serviced?',
      intro: (
        <>
          <p>
            Plan on four visits a year for rooftop units, because filters, coils and drains are quarterly tasks. Two visits, before cooling
            season and before heating season, is the common lower-cost plan. It works when someone on site checks filters and drains in between.
          </p>
          <p>
            Standard 180 sets a minimum frequency for each task and does not set a number of visits. Its text says the frequencies
            are <X href={S180}>“the minimum required for compliance.”</X> Kitchens, dusty sites, coastal air and equipment that runs around the clock need more.
          </p>
        </>
      ),
    },
    {
      h2: 'What can your own staff do, and what needs a contractor?',
      intro: (
        <p>
          Staff can look, listen and log. Repairs, refrigerant and electrical work belong with a trained HVAC company.
          The Pacific Northwest National Laboratory publishes <X href={PNNL}>a sample checklist for packaged units</X> that splits the work the same way.
        </p>
      ),
      list: [
        'On site: check filters for dirt, look for water around the unit, listen for new noises, and note indoor temperatures.',
        'On site: keep one written log per unit with dates, readings and what was done. It shows a new contractor what they are taking on.',
        'Contractor: clean coils, test the compressor and controls, set the economizer, check for refrigerant leaks and replace belts.',
      ],
    },
    {
      h2: 'Is a maintenance contract worth it?',
      intro: (
        <>
          <p>Usually, if a breakdown would close your doors or spoil stock. Federal lab figures show where the savings come from.</p>
        </>
      ),
      list: [
        <>Energy: maintenance programs aimed at efficiency <X key="p" href={PNNL_SAVINGS}>“can save 5% to 20% on energy bills without a significant capital investment.”</X></>,
        <>Repairs: the same source puts the savings from preventive maintenance, compared with waiting for things to fail, at as much as 12% to 18% on average.</>,
        <>Neglected units gain most: <X key="n" href={NREL}>one study in the NREL guide</X> cut energy use 20% to 50% with deep maintenance on rooftop units that were out of specification.</>,
      ],
      after: (
        <p>
          A unit close to the end of its life is the exception. Price <A href="/services/commercial-hvac-replacement">a commercial HVAC replacement</A> before
          you sign a multi-year contract on it.
        </p>
      ),
    },
    {
      h2: 'What should a commercial HVAC maintenance contract say?',
      intro: <p>Get these seven things in writing. Two quotes are only comparable when both answer all of them.</p>,
      list: [
        'Every unit covered, by make, model, serial number and location.',
        'The task list for each visit, and how many visits a year.',
        'Whether filters, belts and refrigerant are included or billed on top.',
        'The hourly labor rate for repairs, and the after-hours rate.',
        'How fast someone arrives when a unit is down.',
        'A written report after each visit, with readings and photos.',
        'The term, the renewal rule and how to cancel.',
      ],
      ordered: true,
      image: {
        src: '/images/services/commercial-hvac-service.webp',
        alt: 'Technician writing inspection notes beside a commercial air handling unit with refrigerant gauges attached',
      },
      after: (
        <p>
          Our <A href="/blog/commercial-hvac-service-agreements-guide-for-property-facility">guide to commercial HVAC service agreements</A> covers
          exclusions and red flags. To compare companies, start with contractors that
          offer <A href="/services/preventive-maintenance-plans">preventive maintenance plans</A>.
        </p>
      ),
    },
    {
      h2: 'What do the refrigerant leak rules require in 2026?',
      intro: (
        <>
          <p>
            Since January 1, 2026, <X href={EPA}>EPA leak rules</X> cover many appliances holding 15 pounds or more of common HFC refrigerants.
            For comfort cooling, a leak rate above 10% starts a 30-day clock to repair it. Owners keep the records for three years.
          </p>
          <p>
            Residential and light commercial air conditioners and heat pumps are exempt, which takes in many rooftop and split systems.
            Chillers are not exempt. Ask your contractor which of your units count, and have the refrigerant type and charge size added to the unit log.
          </p>
        </>
      ),
    },
    {
      h2: 'Where can you find a commercial HVAC maintenance contractor?',
      intro: (
        <p>
          Start with <A href="/services/commercial-hvac-maintenance">commercial HVAC maintenance contractors</A> across the US, or go straight to a city.
          Each city page covers the local permit, the license to check and the climate your units work in:{' '}
          <A href="/new-mexico/albuquerque">Albuquerque</A>, <A href="/massachusetts/boston">Boston</A>, <A href="/georgia/columbus">Columbus, GA</A>,{' '}
          <A href="/texas/dallas">Dallas</A>, <A href="/indiana/indianapolis">Indianapolis</A>, <A href="/nevada/las-vegas">Las Vegas</A>,{' '}
          <A href="/florida/miami">Miami</A>, <A href="/texas/san-antonio">San Antonio</A>, <A href="/california/san-diego">San Diego</A> and{' '}
          <A href="/california/san-jose">San Jose</A>.
        </p>
      ),
    },
  ],
  faqHeading: 'Commercial HVAC maintenance questions',
  faqs: [
    {
      question: 'How often should commercial HVAC filters be changed?',
      answer: 'Check them every three months and change them when they are dirty. Quarterly is the interval in the National Renewable Energy Laboratory’s rooftop unit guide, which is adapted from ASHRAE Standard 180. Restaurants, workshops, dusty sites and buildings near construction often need a monthly check. Write the filter size and the date on the unit log, and ask whether filters are included in your contract, because several contractors bill them separately.',
    },
    {
      question: 'How long do commercial rooftop HVAC units last?',
      answer: 'The US Department of Energy’s Better Buildings program says rooftop units typically last 15 to 20 years, and closer to 10 years in highly corrosive places such as the coast. Other federal work assumes longer average lives, so treat 15 years as the point to start planning, not a deadline. Service records, repair cost and the refrigerant a unit uses tell you more than its age. Get a replacement price before a major repair on an older unit.',
    },
    {
      question: 'What is commercial HVAC service, and how is it different from maintenance?',
      answer: 'Maintenance is planned work on equipment that still runs: cleaning, testing and replacing wear parts on a schedule. Service is the wider word and often means a repair call when something has failed. A maintenance contract may include a set number of repair calls, a discount on them, or none at all. Ask which one you are buying. The price gap is large: one Texas contractor lists $85 per ton for maintenance alone and $185 per ton with repairs included.',
    },
    {
      question: 'How much does a commercial HVAC maintenance contract cost for several units?',
      answer: 'Less per unit than for one. One Dallas-Fort Worth contractor lists $360 to $520 a year for a single 3 to 5 ton rooftop unit with two visits, and $200 to $280 per unit once there are four or more. The technician is already on the roof, so each extra unit adds less travel and setup time. If you manage several buildings, ask for one price list that covers all of them, with every unit listed by location.',
    },
    {
      question: 'How do I find commercial HVAC maintenance companies with good reviews?',
      answer: 'Look for commercial work in the reviews, not only a high score. Reviews that mention rooftop units, tenants, restaurants or property managers tell you more than praise for a home visit. Our city pages list local companies with their Google rating and review count, most-reviewed first. Then call two or three, ask who they maintain equipment for in your type of building, and check the license number with the state or city before you sign.',
    },
  ],
  sources: [
    { label: 'National Renewable Energy Laboratory: rooftop unit maintenance guide (September 2025)', url: NREL },
    { label: 'Pacific Northwest National Laboratory: packaged HVAC equipment checklist', url: PNNL },
    { label: 'Pacific Northwest National Laboratory: maintenance approaches and savings', url: PNNL_SAVINGS },
    { label: 'ASHRAE: Standard 180-2018 preview', url: S180 },
    { label: 'EPA: refrigerant leak repair fact sheet (January 2026)', url: EPA },
    { label: 'US Department of Energy Better Buildings: rooftop unit business case', url: DOE_LIFE },
  ],
}

export const metadata = guideMetadata(content)

export default function Page() {
  return <GuidePage c={content} />
}
