import type { Metadata } from 'next'
import Link from 'next/link'
import { ChevronRight } from 'lucide-react'
import { SITE_URL } from '@/lib/constants'
import { BreadcrumbSchema } from '@/components/SchemaOrg'
import { buildOpenGraph } from '@/lib/og'
import { GUIDES } from '@/config/guides'

const TITLE = 'Commercial HVAC Buyer Guides'
const DESCRIPTION = 'Which guides help you buy commercial HVAC service? Plain answers for property and facility managers, with every figure linked to its source. Free to read.'

// ponytail: a hub with one or two links is thin, so it stays noindex (and out of
// the sitemap) until there are three guides.
export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: `${SITE_URL}/guides` },
  ...(GUIDES.length < 3 && { robots: { index: false, follow: true } }),
  openGraph: buildOpenGraph({ title: TITLE, description: DESCRIPTION, path: '/guides' }),
}

export default function GuidesPage() {
  return (
    <div className="min-h-screen bg-neutral-50">
      <BreadcrumbSchema items={[{ name: 'Home', url: SITE_URL }, { name: 'Guides', url: `${SITE_URL}/guides` }]} />
      <section className="bg-white border-b border-neutral-200 py-12 px-4">
        <div className="max-w-5xl mx-auto">
          <h1 className="text-3xl md:text-4xl font-bold text-neutral-900 font-display mb-4">Commercial HVAC buyer guides</h1>
          <p className="text-lg text-neutral-700 max-w-3xl leading-relaxed">
            Plain answers for property and facility managers. Every figure is linked to where it came from.
          </p>
        </div>
      </section>
      <div className="max-w-5xl mx-auto px-4 py-10 grid sm:grid-cols-2 gap-4">
        {GUIDES.map((g) => (
          <Link
            key={g.slug}
            href={`/guides/${g.slug}`}
            className="group bg-white border border-neutral-200 rounded-xl p-5 hover:border-primary-300 transition-colors"
          >
            <h2 className="text-lg font-semibold text-neutral-900 group-hover:text-primary-600 mb-1.5">{g.title}</h2>
            <p className="text-sm text-neutral-700 leading-relaxed mb-3">{g.blurb}</p>
            <span className="inline-flex items-center gap-1 text-sm font-medium text-primary-600">
              Read the guide
              <ChevronRight size={13} aria-hidden="true" />
            </span>
          </Link>
        ))}
      </div>
    </div>
  )
}
