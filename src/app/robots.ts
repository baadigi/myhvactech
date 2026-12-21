import { MetadataRoute } from 'next'
import { SITE_URL } from '@/lib/constants'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        // '/search?' and '/get-quotes?' = ~11,000 filter/per-listing URLs that were
        // already noindex or canonicalised; blocking saves the crawl. The bare
        // /search and /get-quotes pages stay crawlable.
        disallow: ['/dashboard/', '/admin/', '/api/', '/search?', '/get-quotes?'],
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
  }
}
