// Buyer guides served at /guides/<slug>. One entry per guide; the page body lives
// in src/app/guides/<slug>/page.tsx.
export interface Guide {
  slug: string
  title: string    // card and breadcrumb label
  blurb: string
  updated: string  // YYYY-MM-DD, the day the figures were last checked
}

export const GUIDES: Guide[] = [
  {
    slug: 'commercial-hvac-maintenance',
    title: 'Commercial HVAC Maintenance',
    blurb: 'What each visit covers, how often to schedule it, and what seven contractors publish as their own yearly prices, with every figure linked to its source.',
    updated: '2026-12-31',
  },
]
