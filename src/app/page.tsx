import { headers } from 'next/headers'
import HomeView from '@/components/home/HomeView'
import { HVAC_SERVICES, SITE_URL } from '@/lib/constants'
import { displayName, getDirectoryStats, getHomeFirms } from '@/lib/home-data'
import { serviceImage } from '@/lib/service-images'
import type { Metadata } from 'next'
import './home.css'

// Self-referencing canonical for the homepage (other pages set their own).
export const metadata: Metadata = {
  alternates: { canonical: SITE_URL },
}

/** Visitor location from Vercel's edge headers. Null outside the US or when unknown. */
function visitorPlace(h: Headers) {
  const lat = Number(h.get('x-vercel-ip-latitude') || NaN)
  const lng = Number(h.get('x-vercel-ip-longitude') || NaN)
  const rawCity = h.get('x-vercel-ip-city')
  const state = h.get('x-vercel-ip-country-region')
  if (h.get('x-vercel-ip-country') !== 'US' || !rawCity || !state || Number.isNaN(lat) || Number.isNaN(lng)) return null
  let city = rawCity
  try {
    city = decodeURIComponent(rawCity)
  } catch {}
  return { lat, lng, city, state }
}

export default async function HomePage() {
  const place = visitorPlace(await headers())
  const [stats, firms] = await Promise.all([
    getDirectoryStats().catch((err) => {
      console.error('Homepage directory stats failed:', err)
      return null
    }),
    getHomeFirms(place).catch((err) => {
      console.error('Homepage firms failed:', err)
      return []
    }),
  ])
  return (
    <HomeView
      place={place && { city: place.city, state: place.state }}
      stats={stats}
      firms={firms.map((f) => ({ ...f, company_name: displayName(f.company_name) }))}
      services={HVAC_SERVICES.map((s) => ({ slug: s.slug, name: s.name, image: serviceImage(s.slug) }))}
    />
  )
}
