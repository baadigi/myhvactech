import type { Contractor } from '@/lib/types'

// Whatever a server page hands to a client component ends up readable in the page
// source. Full contractor rows hold emails, owner ids and review notes, so only
// these fields may cross over.

// Only what ContractorCard shows. Full rows are ~15 KB each, all of it shipped to
// the browser; that made /search 500 KB and caused hydration errors on slow loads.
export const CARD_COLUMNS =
  'id, slug, company_name, city, state, phone, logo_url, short_description, description, google_editorial_summary, google_rating, google_review_count, avg_rating, review_count, system_types, emergency_response_minutes, offers_24_7, offers_service_agreements, multi_site_coverage, is_featured, is_verified'

// Only what ContractorProfileTabs reads. Its props are typed from this list, so
// using a field that is missing here fails the type check.
const TAB_FIELDS = [
  'company_name', 'description', 'description_draft', 'city', 'state', 'street_address', 'zip_code',
  'avg_rating', 'review_count', 'reviews', 'faq', 'qa_snippets', 'photos', 'sample_projects', 'services',
  'service_areas', 'service_radius_miles', 'system_types', 'building_types_served', 'brands_serviced',
  'tonnage_range_min', 'tonnage_range_max', 'offers_24_7', 'emergency_response_minutes', 'sla_summary',
  'multi_site_coverage', 'max_sites_supported', 'offers_service_agreements', 'service_agreement_types',
  'dispatch_crm', 'avg_quote_turnaround_hours', 'num_technicians', 'num_nate_certified', 'license_number',
  'insurance_verified', 'year_established', 'operating_hours', 'google_hours', 'google_photos',
  'google_editorial_summary', 'google_formatted_address', 'google_lat', 'google_lng',
] as const satisfies readonly (keyof Contractor)[]

export type TabContractor = Pick<Contractor, (typeof TAB_FIELDS)[number]>

export function tabContractor(c: Contractor): TabContractor {
  return Object.fromEntries(TAB_FIELDS.map((k) => [k, c[k]])) as unknown as TabContractor
}
