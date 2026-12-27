import type { Metadata } from 'next'
import { SITE_URL } from '@/lib/constants'

export const metadata: Metadata = {
  title: 'Free Quotes from Commercial HVAC Contractors',
  description:
    'Need commercial HVAC quotes? Describe your property and what you need. Our team reviews it and follows up by email. Free for facility managers.',
  alternates: { canonical: `${SITE_URL}/get-quotes` },
  openGraph: {
    title: 'Get Free Quotes from Commercial HVAC Contractors',
    description:
      'Need commercial HVAC quotes? Describe your property and what you need. Our team reviews it and follows up by email. Free for facility managers.',
  },
}

export default function GetQuotesLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
