import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { createAdminClient } from '@/lib/supabase/admin'
import { TRADE_KEY } from '@/lib/trade-scope'

// The owner's own listing for the dashboard profile form. `email` is not
// readable by signed-in users at the database level (it would expose every
// listing's email), so this reads it with the service role — only ever the
// row owned by the signed-in user, and only the columns the form uses.
export async function GET() {
  const { data: { user } } = await (await createClient()).auth.getUser()
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const { data: contractor } = await createAdminClient()
    .from('contractors')
    .select(`
      id, slug, company_name, phone, email, website, street_address, city, state,
      zip_code, year_established, license_number, num_technicians,
      service_radius_miles, years_commercial_experience, system_types,
      brands_serviced, building_types_served, tonnage_range_min, tonnage_range_max,
      offers_24_7, emergency_response_minutes, multi_site_coverage,
      max_sites_supported, offers_service_agreements, service_agreement_types,
      dispatch_crm, avg_quote_turnaround_hours, uses_gps_tracking,
      num_nate_certified, sla_summary, description, short_description
    `)
    .eq('trade', TRADE_KEY)
    .eq('owner_id', user.id)
    .maybeSingle()
  if (!contractor) return NextResponse.json({ error: 'No listing' }, { status: 404 })

  return NextResponse.json({ contractor })
}
