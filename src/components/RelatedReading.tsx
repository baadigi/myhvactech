import Link from 'next/link'

/** Heading plus one paragraph; [anchor](/path) in `text` becomes an in-sentence link. */
export default function RelatedReading({ heading, text }: { heading: string; text?: string }) {
  if (!text) return null
  return (
    <section className="mb-12">
      <h2 className="text-xl font-semibold text-neutral-900 mb-3">{heading}</h2>
      <p className="text-base text-neutral-700 leading-relaxed max-w-3xl">
        {text.split(/(\[[^\]]+\]\([^)]+\))/).map((part, i) => {
          const m = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/)
          return m
            ? <Link key={i} href={m[2]} className="text-primary-600 hover:text-primary-700 underline">{m[1]}</Link>
            : part
        })}
      </p>
    </section>
  )
}
