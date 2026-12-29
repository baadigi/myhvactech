// Word-boundary-safe clamps so page <title>/meta description stay within the
// lengths Google renders (~60 chars / ~155 chars). Applied in the money-page
// generateMetadata()s; a no-op on already-short strings.

export function clampTitle(title: string, max = 60): string {
  const t = title.trim()
  if (t.length <= max) return t
  const cut = t.slice(0, max)
  const lastSpace = cut.lastIndexOf(' ')
  return (lastSpace > 20 ? cut.slice(0, lastSpace) : cut).trim()
}

export function clampDescription(desc: string, max = 155): string {
  const d = desc.trim()
  if (d.length <= max) return d
  // Prefer ending on a whole sentence when that still leaves a useful length:
  // "…since 1980. Call today." → "…since 1980." instead of "…since 1980. Call…".
  const head = d.slice(0, max + 1)
  const end = Math.max(head.lastIndexOf('. '), head.lastIndexOf('! '), head.lastIndexOf('? '))
  if (end >= 120) return head.slice(0, end + 1)
  const cut = d.slice(0, max - 1)
  const lastSpace = cut.lastIndexOf(' ')
  return (lastSpace > 60 ? cut.slice(0, lastSpace) : cut).trimEnd() + '…'
}

// Stored profile text calls reviews, customers, quotes etc. "verified", but nothing
// on the site is verified by us. Drop the adjective at render instead of rewriting
// thousands of rows. Keeps advice ("should be verified through") and
// "verified by customers"; VERB_CLAIMS rewords "the company is verified to/as/for".
// ponytail: word lists, not grammar; extend them if a live scan finds a bad sentence.
const VERB_CLAIMS: [RegExp, string][] = [
  [/\b(is|are) verified to (servic|serv|provid)e\b/gi, '$1 listed as $2ing'],
  [/\b(is|are) verified to carry\b/gi, '$1 listed as carrying'],
  [/\b(is|are|is primarily) verified (as|for|on)\b/gi, '$1 listed $2'],
  [/\bis verified at 100%/gi, 'should be confirmed before hiring'],
  [/\bare independently verified and /gi, ''],
  [/\bare independently verified through\b/gi, 'are listed in'],
  [/\bcurrently verified\b/gi, 'current'],
  [/\bregionally verified\b/gi, 'regional'],
  [/\bpublicly verified\b/gi, 'publicly available'],
  [/\ban independently verified (?=[^aeiou\s])/gi, 'a '],
  [/(?<!\b(?:or|is|are|be|been) )\bindependently verified (?!and |by |for |through )/gi, ''],
]

export function dropVerified(input: string): string {
  const text = VERB_CLAIMS.reduce((s, [from, to]) => s.replace(from, to), input)
  return text.replace(
    /(?<![-\w])(?:(a) )?(?<!\b(?:is|are|be|been|was|were|\w+ly) )(verified)\s+(?!(?:by|to|for|through|as|on|at|across|in|that|with|via|against|and|or|power)\b(?! \w+ing condition))(\S)(\S*)/gi,
    (_m, article: string | undefined, verified: string, first: string, rest: string) => {
      if (article) {
        const vowel = /^(?:[aeio]|u(?!ni|s)|hvac)/i.test(first + rest)
        return `${article}${vowel ? 'n' : ''} ${first}${rest}`
      }
      return (verified[0] === 'V' ? first.toUpperCase() : first) + rest
    },
  )
}

// First wording that fits the budget (longest first); falls back to the last.
export function firstFit(max: number, ...options: string[]): string {
  return options.find((o) => o.length <= max) ?? options[options.length - 1]
}

// Cleans a blog body's inline <img> tags before they're rendered raw:
//  1. Routes raster (png/jpg) images through the weserv proxy as width-capped
//     WebP — kills the oversized-image issue without re-uploading anything.
//  2. Guarantees every <img> has an alt (falls back to the post title).
export function optimizeBlogBody(html: string, altFallback: string): string {
  const alt = altFallback.replace(/"/g, '&quot;')
  return html
    .replace(
      /(<img\b[^>]*\bsrc=")(https?:\/\/[^"]+\.(?:png|jpe?g))(?:\?[^"]*)?"/gi,
      (_m, pre, url) =>
        `${pre}https://images.weserv.nl/?url=${encodeURIComponent(url)}&w=1200&output=webp&q=82"`,
    )
    .replace(/<img(?![^>]*\salt=)/gi, `<img alt="${alt}"`)
}
