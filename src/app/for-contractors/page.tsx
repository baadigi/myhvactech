import { Metadata } from 'next'
import Link from 'next/link'
import {
  CheckCircle, Shield,
  Bell, HelpCircle, ArrowRight, Building2,
  Award, Filter, DollarSign, Target
} from 'lucide-react'
import { SITE_URL } from '@/lib/constants'
import ContractorNewsletterForm from '@/components/ContractorNewsletterForm'

export const metadata: Metadata = {
  title: 'Commercial HVAC Leads from Property Managers',
  description:
    'Want commercial HVAC leads? List your company free and get found by facility and property managers. Commercial only, no residential leads.',
  alternates: { canonical: `${SITE_URL}/for-contractors` },
  openGraph: {
    title: 'Get Found by Commercial Property Managers',
    description:
      'List your company where facility managers and property directors look for commercial HVAC contractors.',
  },
}

const HOW_IT_WORKS = [
  {
    step: '01',
    title: 'Complete Your Commercial Profile',
    desc: 'Add your commercial experience, system expertise, sample projects, and SLA commitments. The more detail you provide, the better we can match you to the right leads.',
    icon: <Building2 size={20} aria-hidden="true" />,
  },
  {
    step: '02',
    title: 'Get Commercially Verified',
    desc: 'We confirm your license, insurance, and commercial track record. Verified profiles display a Commercially Verified badge on every listing.',
    icon: <Shield size={20} aria-hidden="true" />,
  },
  {
    step: '03',
    title: 'Get Found by Property Managers',
    desc: 'Property managers browse by city, service, and building type. Our team also reviews quote requests and looks for contractors who fit.',
    icon: <Bell size={20} aria-hidden="true" />,
  },
]

const LEAD_DIFFERENTIATORS = [
  {
    icon: <Building2 size={18} aria-hidden="true" />,
    title: 'Commercial Only',
    desc: 'Every request is from a property manager, facility director, or building owner — never a homeowner.',
  },
  {
    icon: <Filter size={18} aria-hidden="true" />,
    title: 'Pre-Qualified',
    desc: 'We capture building type, sq ft, number of units, budget range, and timing up front.',
  },
  {
    icon: <Target size={18} aria-hidden="true" />,
    title: 'Reviewed, Not Blasted',
    desc: 'We do not send quote requests to a long list of contractors.',
  },
  {
    icon: <DollarSign size={18} aria-hidden="true" />,
    title: 'Real Deal Sizes',
    desc: 'Average lead value is $28K. These are service agreements, equipment replacements, and multi-site contracts.',
  },
]

const FAQ = [
  {
    q: 'How do quote requests work?',
    a: 'Property managers describe their building and project on our quote form. Our team reviews each request and looks for contractors who fit. A complete profile makes it easier for us to find you.',
  },
  {
    q: 'What information do I get with each lead?',
    a: 'The quote form asks for: building type (office, healthcare, retail, etc.), square footage, number of units or RTUs, budget band, project timing, and the property manager\'s contact information. The property manager enters it up front, so you start the conversation with context.',
  },
  {
    q: 'What types of leads will I receive?',
    a: 'All leads are from commercial property managers, facility directors, or building owners. Lead types include equipment replacement (average $28K+), multi-site service agreements, emergency service calls, and energy retrofit projects. We do not route residential leads — our intake form does not accept single-family or homeowner requests.',
  },
  {
    q: 'How do I get the Commercially Verified badge?',
    a: 'We confirm your state contractor license, insurance certificate, and review your commercial project history. Once verified, the badge displays on all your profile pages and search results.',
  },
  {
    q: 'Is it really free to list my business?',
    a: 'Yes — completely free right now. There are no plans, no credit card, and no charge to list your business. Add your contact info, services, and service areas. We review new listings before they go live.',
  },
]

export default function ForContractorsPage() {
  return (
    <main className="min-h-screen bg-white">

      {/* ── Hero ──────────────────────────────────────────────────────────── */}
      <section className="bg-gradient-to-br from-primary-900 via-primary-800 to-primary-700 py-20 px-4 text-white">
        <div className="max-w-5xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-primary-700/60 border border-primary-500/40 rounded-full px-4 py-1.5 text-sm text-primary-200 mb-6">
            <Award size={14} aria-hidden="true" />
            For Commercial HVAC Contractors
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-display mb-5 leading-tight">
            Get Found by Commercial<br />Property Managers in Your Market
          </h1>
          <p className="text-lg md:text-xl text-primary-200 max-w-2xl mx-auto leading-relaxed mb-8">
            Get found by facility managers and property directors looking for commercial HVAC contractors. No residential leads. No tire-kickers.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="/for-contractors/claim"
              className="inline-flex items-center gap-2 bg-white text-primary-700 font-bold text-base px-8 py-4 rounded-xl hover:bg-primary-50 transition-colors shadow-lg"
            >
              Claim Your Market Slot
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <Link
              href="/for-contractors/claim"
              className="inline-flex items-center gap-2 bg-primary-600/60 border border-primary-500/50 text-white font-semibold text-base px-8 py-4 rounded-xl hover:bg-primary-600 transition-colors"
            >
              List Your Business Free
            </Link>
          </div>
        </div>
      </section>

      {/* ── Trust Stats ───────────────────────────────────────────────────── */}
      <section className="bg-neutral-900 py-10 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 text-center">
            {[
              { stat: '$28,000', label: 'Avg Deal Size' },
              { stat: 'Free', label: 'To List Your Business' },
              { stat: '100%', label: 'Commercial Leads' },
            ].map(({ stat, label }) => (
              <div key={label}>
                <div className="text-3xl font-bold text-white font-display">{stat}</div>
                <div className="text-sm text-neutral-400 mt-1">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── How It Works ─────────────────────────────────────────────────── */}
      <section className="py-16 px-4 bg-neutral-50">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-2xl md:text-3xl font-bold text-neutral-900 font-display">How It Works</h2>
            <p className="text-neutral-500 mt-2">Three steps to get in front of commercial property managers</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {HOW_IT_WORKS.map(({ step, title, desc, icon }) => (
              <div key={step} className="bg-white border border-neutral-200 rounded-2xl p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-primary-100 text-primary-600 flex items-center justify-center shrink-0">
                    {icon}
                  </div>
                  <span className="text-2xl font-bold text-neutral-200 font-display">{step}</span>
                </div>
                <h3 className="text-base font-semibold text-neutral-900 mb-2">{title}</h3>
                <p className="text-sm text-neutral-500 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── What Makes Our Leads Different ───────────────────────────────── */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-2xl md:text-3xl font-bold text-neutral-900 font-display">
              What Makes Our Leads Different
            </h2>
            <p className="text-neutral-500 mt-2 max-w-xl mx-auto">
              Our quote form asks for the building and project details you need, and our team reviews every request.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {LEAD_DIFFERENTIATORS.map(({ icon, title, desc }) => (
              <div key={title} className="border border-neutral-200 rounded-2xl p-5 bg-neutral-50">
                <div className="w-9 h-9 rounded-lg bg-primary-100 text-primary-600 flex items-center justify-center mb-4">
                  {icon}
                </div>
                <h3 className="text-sm font-semibold text-neutral-900 mb-1.5">{title}</h3>
                <p className="text-xs text-neutral-500 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>

          {/* Lead detail callout */}
          <div className="mt-10 bg-primary-50 border border-primary-200 rounded-2xl p-6 md:p-8">
            <div className="flex flex-col md:flex-row md:items-center gap-4">
              <div className="flex-1">
                <h3 className="text-sm font-bold text-primary-900 mb-1">Our quote form asks for:</h3>
                <div className="flex flex-wrap gap-2 mt-3">
                  {[
                    'Building type',
                    'Square footage',
                    '# of units / RTUs',
                    'Budget band',
                    'Project timing',
                    'Contact info',
                  ].map((item) => (
                    <span
                      key={item}
                      className="inline-flex items-center gap-1.5 bg-white border border-primary-200 text-primary-700 text-xs font-medium px-3 py-1 rounded-full"
                    >
                      <CheckCircle size={11} aria-hidden="true" />
                      {item}
                    </span>
                  ))}
                </div>
              </div>
              <div className="shrink-0">
                <Link
                  href="/for-contractors/claim"
                  className="inline-flex items-center gap-2 bg-primary-600 text-white font-semibold text-sm px-6 py-3 rounded-xl hover:bg-primary-700 transition-colors"
                >
                  Claim Your Slot
                  <ArrowRight size={14} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* ── Free visibility scan (BaaDigi lead magnet) ───────────────────── */}
      <section className="py-16 px-4 bg-neutral-900">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-white font-display mb-2">
            Before you list — see if buyers can find you
          </h2>
          <p className="text-neutral-400 text-sm mb-6 max-w-xl mx-auto">
            Run a free scan of your website. See how you show up in Google &amp; AI search, how fast your site loads, and what&apos;s costing you commercial leads. No email required.
          </p>
          <div className="rounded-2xl overflow-hidden border border-neutral-700 shadow-xl bg-neutral-900">
            <iframe
              src="https://www.baadigi.com/audit/embed?utm_source=myhvactech&utm_medium=directory&utm_campaign=for-contractors"
              title="Free website visibility scan"
              loading="lazy"
              className="w-full"
              style={{ height: 460, border: 0 }}
            />
          </div>
        </div>
      </section>

      {/* ── List Your Business (free) ────────────────────────────────────── */}
      <section id="list" className="py-16 px-4 bg-neutral-50">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-neutral-900 font-display mb-3">List Your Business Free</h2>
          <p className="text-neutral-500 mb-8 max-w-xl mx-auto">
            Listing is completely free right now — no plans, no credit card. Add your business and get found by property managers in your metro.
          </p>
          <Link
            href="/for-contractors/claim"
            className="inline-flex items-center gap-2 bg-primary-600 text-white font-semibold text-base px-8 py-4 rounded-xl hover:bg-primary-700 transition-colors shadow-lg"
          >
            Get Listed Free
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </section>

      {/* ── FAQ ─────────────────────────────────────────────────────────── */}
      <section className="py-16 px-4 bg-neutral-50">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold text-neutral-900 font-display text-center mb-10">
            Frequently Asked Questions
          </h2>
          <div className="space-y-4">
            {FAQ.map((item, i) => (
              <div key={i} className="border border-neutral-200 rounded-xl p-5 bg-white">
                <h3 className="text-sm font-semibold text-neutral-900 mb-2 flex items-start gap-2">
                  <HelpCircle size={15} className="text-neutral-400 mt-0.5 shrink-0" aria-hidden="true" />
                  {item.q}
                </h3>
                <p className="text-sm text-neutral-600 leading-relaxed pl-5">{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Contractor newsletter ─────────────────────────────────────────── */}
      <section className="py-16 px-4 bg-white border-t border-neutral-100">
        <div className="max-w-xl mx-auto">
          <div className="text-center mb-6">
            <h2 className="text-2xl md:text-3xl font-bold text-neutral-900 font-display mb-2">
              Commercial HVAC contractor updates
            </h2>
            <p className="text-neutral-500 text-sm max-w-md mx-auto">
              Market tips, listing best practices, and lead-routing news for commercial HVAC contractors — never residential or homeowner content.
            </p>
          </div>
          <ContractorNewsletterForm source="myhvac.tech for-contractors newsletter" />
        </div>
      </section>

      {/* ── Final CTA ────────────────────────────────────────────────────── */}
      <section className="py-16 px-4 bg-primary-700">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-white font-display mb-3">
            Claim Your Market Slot Today
          </h2>
          <p className="text-primary-200 mb-6 text-base">
            List your company where property managers in your metro look for commercial HVAC contractors.
          </p>
          <Link
            href="/for-contractors/claim"
            className="inline-flex items-center gap-2 bg-white text-primary-700 font-bold text-base px-8 py-4 rounded-xl hover:bg-primary-50 transition-colors shadow-lg"
          >
            Claim Your Market Slot
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
          <p className="text-primary-300 text-xs mt-4">Free listing available. No credit card required to get started.</p>
        </div>
      </section>

    </main>
  )
}
