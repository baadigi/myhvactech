import type { NextConfig } from 'next'
import { archivedBlogRedirects } from './src/lib/archived-blog-redirects'

const securityHeaders = [
  { key: 'X-DNS-Prefetch-Control', value: 'on' },
  { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
  { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
  {
    key: 'Content-Security-Policy',
    value: [
      "default-src 'self'",
      "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://www.googletagmanager.com https://www.google-analytics.com https://pagead2.googlesyndication.com https://adservice.google.com https://tpc.googlesyndication.com https://analytics.ahrefs.com https://www.clarity.ms https://scripts.clarity.ms",
      "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com https://unpkg.com",
      "img-src 'self' data: blob: https: http:",
      "font-src 'self' https://fonts.gstatic.com",
      "connect-src 'self' https://*.supabase.co https://*.google-analytics.com https://www.google-analytics.com https://analytics.google.com https://stats.g.doubleclick.net https://*.g.doubleclick.net https://www.google.com https://www.googletagmanager.com https://pagead2.googlesyndication.com https://maps.googleapis.com https://analytics.ahrefs.com https://*.clarity.ms",
      "frame-src 'self' https://www.baadigi.com https://googleads.g.doubleclick.net https://tpc.googlesyndication.com https://www.google.com https://maps.google.com",
      "object-src 'none'",
      "base-uri 'self'",
      "form-action 'self'",
      "frame-ancestors 'none'",
      "upgrade-insecure-requests",
    ].join('; '),
  },
]

// Browser clients only take a publishable key.
const browserKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY
if (browserKey && !browserKey.startsWith('sb_publishable_')) {
  throw new Error('NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY must be a publishable key (sb_publishable_...)')
}

const nextConfig: NextConfig = {
  // Googlebot/GPTBot aren't in Next's default HTML-limited bot list, so on dynamic
  // pages <title>/canonical can stream into <body>. Block metadata for every UA.
  htmlLimitedBots: /.*/,
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: '*.supabase.co' },
      { protocol: 'https', hostname: 'lh3.googleusercontent.com' },
      { protocol: 'https', hostname: 'maps.googleapis.com' },
    ],
    formats: ['image/avif', 'image/webp'],
    minimumCacheTTL: 60 * 60 * 24 * 30, // 30 days
  },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: securityHeaders,
      },
    ]
  },
  // Bare /contractors has no index route (only /contractors/[slug]) — it 404s.
  // Send it to the browse surface instead of a dead end.
  async redirects() {
    return [
      { source: '/contractors', destination: '/search', permanent: true },
      // Paid pricing page retired — listings are free for now.
      { source: '/for-contractors/pricing', destination: '/for-contractors', permanent: true },
      // Dead AI blog posts → relevant commercial pages (archive SQL applied after deploy).
      ...archivedBlogRedirects,
      // Allfaze listing moved Albany, NY → Williamstown, MA (their real location), Dec 2026.
      { source: '/contractors/allfaze-mechanical-inc-albany', destination: '/contractors/allfaze-mechanical-inc-williamstown', permanent: true },
      { source: '/for-contractors/claim/allfaze-mechanical-inc-albany', destination: '/for-contractors/claim/allfaze-mechanical-inc-williamstown', permanent: true },
      // Pape is a Chevy truck dealer, not HVAC — listing removed Dec 2026.
      { source: '/contractors/pape-commercial-truck-center-portland', destination: '/maine/portland', permanent: true },
      { source: '/contractors/pape-commercial-truck-center-portland/:path*', destination: '/maine/portland', permanent: true },
      { source: '/for-contractors/claim/pape-commercial-truck-center-portland', destination: '/maine/portland', permanent: true },
      // Not HVAC contractors (parts distributors, a trade group, a truck-refrigeration dealer) — listings removed Dec 2026.
      ...([
        ['applied-industrial-technologies-cheyenne', '/wyoming/cheyenne'],
        ['motion-casper', '/wyoming/casper'],
        ['industrial-heating-equipment-association-cincinnati', '/ohio/cincinnati'],
        ['mhc-carrier-transicold-little-rock-little-rock', '/arkansas/little-rock'],
      ] as const).flatMap(([slug, destination]) => [
        { source: `/contractors/${slug}`, destination, permanent: true },
        { source: `/contractors/${slug}/:path*`, destination, permanent: true },
        { source: `/for-contractors/claim/${slug}`, destination, permanent: true },
      ]),
    ]
  },
  poweredByHeader: false,
  compress: true,
}

export default nextConfig
