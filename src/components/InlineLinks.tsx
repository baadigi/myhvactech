import Link from 'next/link'

const style = 'text-primary-600 hover:text-primary-700 underline'

/** Same text without the links, for schema. */
export const plain = (text: string) => text.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')

/** Plain text where [anchor](/path) or [anchor](https://...) becomes an in-sentence link. */
export default function InlineLinks({ text }: { text: string }) {
  return text.split(/(\[[^\]]+\]\([^)]+\))/).map((part, i) => {
    const m = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/)
    if (!m) return part
    return m[2].startsWith('/')
      ? <Link key={i} href={m[2]} className={style}>{m[1]}</Link>
      : <a key={i} href={m[2]} target="_blank" rel="noopener" className={style}>{m[1]}</a>
  })
}
