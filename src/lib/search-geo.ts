export interface Point {
  lat: number
  lng: number
}

const MILES_PER_DEGREE = 69

export function milesBetween(a: Point, b: Point): number {
  const rad = Math.PI / 180
  const h =
    Math.sin(((b.lat - a.lat) * rad) / 2) ** 2 +
    Math.cos(a.lat * rad) * Math.cos(b.lat * rad) * Math.sin(((b.lng - a.lng) * rad) / 2) ** 2
  return 2 * 3958.8 * Math.asin(Math.sqrt(h))
}

/** Lat/lng box that fully contains the circle, for a cheap database pre-filter. */
export function boxAround(c: Point, miles: number) {
  const dLat = (miles / MILES_PER_DEGREE) * 1.01
  const dLng = dLat / Math.cos((c.lat * Math.PI) / 180)
  return { minLat: c.lat - dLat, maxLat: c.lat + dLat, minLng: c.lng - dLng, maxLng: c.lng + dLng }
}

/** Median point of a city's listings. When the name exists in several states, the most common one wins. */
export function cityCenter(
  rows: { state: string | null; google_lat: number; google_lng: number }[],
): Point | null {
  const byState = new Map<string, typeof rows>()
  for (const r of rows) {
    const key = (r.state ?? '').toUpperCase()
    byState.set(key, [...(byState.get(key) ?? []), r])
  }
  const best = [...byState.values()].sort((a, b) => b.length - a.length)[0]
  if (!best) return null
  const median = (xs: number[]) => xs.sort((a, b) => a - b)[Math.floor(xs.length / 2)]
  return { lat: median(best.map((r) => r.google_lat)), lng: median(best.map((r) => r.google_lng)) }
}

/** Up to five page numbers around the current page. */
export function pageWindow(current: number, total: number): number[] {
  const start = Math.max(1, Math.min(current - 2, total - 4))
  return Array.from({ length: Math.min(5, total) }, (_, i) => start + i)
}
