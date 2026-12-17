import { NextResponse } from 'next/server'
import { pushLeadToGHL } from '@/lib/ghl'

// Contractor newsletter opt-in. Upserts into GoHighLevel only — no Supabase table.
export async function POST(request: Request) {
  let body: {
    email?: string
    companyName?: string
    source?: string
  }
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 })
  }

  const email = body.email?.trim()
  const companyName = body.companyName?.trim() || null
  const source = body.source?.trim() || 'myhvac.tech contractor newsletter'

  if (!email) {
    return NextResponse.json({ error: 'Work email is required' }, { status: 400 })
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: 'Enter a valid work email' }, { status: 422 })
  }

  await pushLeadToGHL({
    email,
    companyName,
    source,
    tags: ['newsletter-optin', 'directory-contractor'],
    note: [
      '📧 Contractor newsletter opt-in',
      companyName ? `Company: ${companyName}` : null,
      `Source: ${source}`,
    ]
      .filter(Boolean)
      .join('\n'),
  })

  return NextResponse.json({ success: true })
}
