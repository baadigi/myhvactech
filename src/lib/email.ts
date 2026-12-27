import { Resend } from 'resend'

const resend = new Resend(process.env.RESEND_API_KEY)

/** NOTIFY_FROM_EMAIL takes a bare address ("notifications@leads.example.com"); the site name is added.
 *  A full "Name <addr>" string is passed through untouched. */
const withSiteName = (v: string) => (v.includes('<') ? v : `My HVAC Tech <${v}>`)
const FROM_EMAIL = withSiteName(process.env.NOTIFY_FROM_EMAIL || 'notifications@myhvac.tech')
/** Second sender on another verified domain, so an alert still lands if the first is refused. */
const FALLBACK_FROM_EMAIL = process.env.NOTIFY_FROM_FALLBACK && withSiteName(process.env.NOTIFY_FROM_FALLBACK)
const NOTIFY_EMAIL = 'ryan@baadigi.com'

/** Returns true if Resend accepted the notification. Never throws: a failed notification
 *  must not fail the signup or lead request that triggered it. */
export async function sendNotification({
  subject,
  html,
  to,
}: {
  subject: string
  html: string
  to?: string // defaults to the internal notify inbox
}): Promise<boolean> {
  const recipient = to || NOTIFY_EMAIL
  const senders = [FROM_EMAIL, FALLBACK_FROM_EMAIL].filter(Boolean) as string[]

  for (const from of senders) {
    try {
      const { error } = await resend.emails.send({ from, to: recipient, subject, html })
      if (!error) return true
      console.error(`[NOTIFY-FAIL] from=${from} subject="${subject}"`, error)
    } catch (err) {
      console.error(`[NOTIFY-FAIL] from=${from} subject="${subject}"`, err)
    }
  }
  return false
}
