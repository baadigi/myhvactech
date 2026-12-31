import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ChevronRight, CheckCircle } from 'lucide-react'
import { SITE_URL, SITE_NAME } from '@/lib/constants'
import { FAQSchema, BreadcrumbSchema } from '@/components/SchemaOrg'
import JsonLd from '@/components/JsonLd'
import { buildOpenGraph } from '@/lib/og'
import { GUIDES } from '@/config/guides'

// Shared frame for the buyer guides at /guides/<slug>. A guide page is one content
// object plus two lines: `export const metadata = guideMetadata(c)` and
// `export default () => <GuidePage c={c} />`.

export const guideLink = 'text-primary-600 hover:text-primary-700 font-medium underline'

interface GuideImage { src: string; alt: string }

export interface GuideSection {
  h2: string
  intro?: ReactNode
  /** Checklist items (ticks), or numbered steps when `ordered`. */
  list?: ReactNode[]
  ordered?: boolean
  table?: { head: string[]; rows: ReactNode[][] }
  image?: GuideImage
  after?: ReactNode
}

export interface GuideContent {
  slug: string
  title: string        // <title>, 45 chars or fewer; the layout appends the brand
  description: string  // 155 chars or fewer
  h1: string
  answer: ReactNode    // answer-first passage, 40 to 60 words
  byline: string       // how the page was checked
  cover: GuideImage
  published: string    // YYYY-MM-DD
  sections: GuideSection[]
  faqHeading: string
  faqs: { question: string; answer: string }[]
  sources: { label: string; url: string }[]
}

export function guideMetadata(c: GuideContent): Metadata {
  return {
    title: c.title,
    description: c.description,
    alternates: { canonical: `${SITE_URL}/guides/${c.slug}` },
    openGraph: {
      ...buildOpenGraph({ title: c.title, description: c.description, path: `/guides/${c.slug}`, image: `${SITE_URL}${c.cover.src}` }),
      type: 'article',
    },
    twitter: { card: 'summary_large_image', title: c.title, description: c.description, images: [`${SITE_URL}${c.cover.src}`] },
  }
}

export default function GuidePage({ c }: { c: GuideContent }) {
  const guide = GUIDES.find((g) => g.slug === c.slug)
  if (!guide) notFound()
  const url = `${SITE_URL}/guides/${c.slug}`
  const updated = new Date(`${guide.updated}T12:00:00Z`).toLocaleDateString('en-US', {
    month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC',
  })

  return (
    <div className="min-h-screen bg-neutral-50">
      <JsonLd data={{
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: c.h1,
        description: c.description,
        image: `${SITE_URL}${c.cover.src}`,
        mainEntityOfPage: url,
        datePublished: c.published,
        dateModified: guide.updated,
        author: { '@type': 'Organization', name: SITE_NAME, url: `${SITE_URL}/about` },
        publisher: { '@type': 'Organization', name: SITE_NAME, url: SITE_URL },
      }} />
      <FAQSchema items={c.faqs} />
      <BreadcrumbSchema items={[
        { name: 'Home', url: SITE_URL },
        { name: 'Guides', url: `${SITE_URL}/guides` },
        { name: guide.title, url },
      ]} />

      <section className="bg-white border-b border-neutral-200 py-12 px-4">
        <div className="max-w-5xl mx-auto grid lg:grid-cols-[3fr_2fr] gap-8 items-center">
          <div>
            <nav className="flex flex-wrap items-center gap-1.5 text-xs text-neutral-600 mb-2 [&_a]:inline-flex [&_a]:items-center [&_a]:min-h-11" aria-label="Breadcrumb">
              <Link href="/" className="hover:text-neutral-900 transition-colors">Home</Link>
              <ChevronRight size={12} aria-hidden="true" />
              <Link href="/guides" className="hover:text-neutral-900 transition-colors">Guides</Link>
              <ChevronRight size={12} aria-hidden="true" />
              <span className="text-neutral-700">{guide.title}</span>
            </nav>
            <h1 className="text-3xl md:text-4xl font-bold text-neutral-900 font-display mb-4">{c.h1}</h1>
            <p className="text-lg text-neutral-700 leading-relaxed">{c.answer}</p>
            <p className="text-sm text-neutral-600 leading-relaxed mt-4">
              By {SITE_NAME}. {c.byline} Last updated: {updated}.
            </p>
          </div>
          <Image
            src={c.cover.src}
            alt={c.cover.alt}
            width={1600}
            height={1195}
            priority
            sizes="(min-width: 1024px) 400px, 100vw"
            className="w-full h-auto rounded-xl"
          />
        </div>
      </section>

      <div className="max-w-5xl mx-auto px-4 py-10">
        {c.sections.map((s) => (
          <section key={s.h2} className="mb-12">
            <h2 className="text-2xl font-semibold text-neutral-900 mb-3">{s.h2}</h2>
            {s.intro && <div className="text-base text-neutral-700 leading-relaxed mb-5 max-w-3xl space-y-3">{s.intro}</div>}

            {s.table && (
              <div tabIndex={0} role="region" aria-label={`${s.h2} table`} className="overflow-x-auto bg-white border border-neutral-200 rounded-xl">
                <table className="w-full text-sm text-left">
                  <thead className="text-neutral-600 border-b border-neutral-200">
                    <tr>
                      {s.table.head.map((h) => <th key={h} scope="col" className="px-4 py-3 font-semibold">{h}</th>)}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-neutral-100 text-neutral-700 align-top [&_a]:inline-flex [&_a]:items-center [&_a]:min-h-11">
                    {s.table.rows.map((row, i) => (
                      <tr key={i}>
                        {row.map((cell, j) => j === 0
                          ? <th key={j} scope="row" className="px-4 py-3 font-semibold text-neutral-900 min-w-36">{cell}</th>
                          : <td key={j} className="px-4 py-3 min-w-40 leading-relaxed">{cell}</td>)}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {s.list && (s.ordered ? (
              <ol className="space-y-3 list-decimal pl-5 max-w-3xl text-base text-neutral-700 leading-relaxed marker:text-neutral-600 marker:font-semibold">
                {s.list.map((item, i) => <li key={i} className="pl-1">{item}</li>)}
              </ol>
            ) : (
              <ul className="space-y-3 max-w-3xl">
                {s.list.map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-base text-neutral-700 leading-relaxed">
                    <CheckCircle size={17} className="text-primary-500 mt-1 shrink-0" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            ))}

            {s.image && (
              <Image
                src={s.image.src}
                alt={s.image.alt}
                width={1600}
                height={1195}
                sizes="(min-width: 768px) 640px, 100vw"
                className="w-full max-w-2xl h-auto rounded-xl mt-6"
              />
            )}

            {s.after && <div className="text-base text-neutral-700 leading-relaxed mt-5 max-w-3xl space-y-3">{s.after}</div>}
          </section>
        ))}

        <section className="mb-12 bg-primary-600 rounded-2xl p-8 text-white" data-nosnippet>
          <h2 className="text-xl font-bold mb-2">Ready to get a maintenance quote?</h2>
          <p className="mb-5 max-w-2xl">Compare commercial HVAC contractors near your building, or send one request and get quotes back. It is free.</p>
          <div className="flex flex-wrap gap-3">
            <Link href="/get-quotes" className="inline-flex items-center min-h-11 bg-white text-primary-700 font-semibold px-5 rounded-lg hover:bg-primary-50">Request free quotes</Link>
            <Link href="/search" className="inline-flex items-center min-h-11 border border-white text-white font-semibold px-5 rounded-lg hover:bg-primary-700">Find a contractor</Link>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-semibold text-neutral-900 mb-2">{c.faqHeading}</h2>
          <div className="divide-y divide-neutral-200 max-w-3xl">
            {c.faqs.map((f) => (
              <div key={f.question} className="py-5">
                <h3 className="text-base font-semibold text-neutral-900 mb-1.5">{f.question}</h3>
                <p className="text-base text-neutral-700 leading-relaxed">{f.answer}</p>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-neutral-900 mb-2">Sources</h2>
          <ul className="text-sm text-neutral-700">
            {c.sources.map((s) => (
              <li key={s.url}>
                <a href={s.url} target="_blank" rel="noopener" className={`${guideLink} inline-flex items-center min-h-11`}>{s.label}</a>
              </li>
            ))}
          </ul>
          <p className="text-sm text-neutral-600 max-w-3xl leading-relaxed mt-3" data-nosnippet>
            Something out of date? <Link href="/contact" className="underline">Tell us</Link> and include a link to the source, and we will fix it.
          </p>
        </section>
      </div>
    </div>
  )
}
