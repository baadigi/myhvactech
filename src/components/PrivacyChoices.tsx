'use client'

import { useEffect, useState, type CSSProperties, type ReactNode } from 'react'

// US-style opt-out, same model as The Recon Pros and Revivify: trackers run by
// default, "Opt out" stops them and clears their cookies, and a Global Privacy
// Control browser signal counts as an opt-out. Put every tracker inside
// <PrivacyGate>; put <PrivacyChoicesLink> next to the footer's Privacy Policy link.
const BAR = '#171717' // the site's own dark brand color
const NOTICE = 'We use cookies and session recording for analytics and advertising.'
const KEY = 'privacy-choice' // "granted" | "denied"
const OPEN = 'open-privacy-choices'

type Win = Window & Record<string, unknown> & {
  fbq?: (...a: unknown[]) => void
  google_tag_manager?: Record<string, unknown>
}

// First-party cookies only; the vendors' own-domain cookies are out of reach.
function clearTrackingCookies() {
  const root = location.hostname.split('.').slice(-2).join('.')
  for (const pair of document.cookie.split(';')) {
    const name = pair.split('=')[0].trim()
    if (!/^_(ga|gid|gcl|gat|fbp|fbc|clck|clsk)/.test(name)) continue
    for (const domain of ['', `;domain=${location.hostname}`, `;domain=.${root}`]) {
      document.cookie = `${name}=;path=/;max-age=0${domain}`
    }
  }
}

// Quiets GA4's and Meta's goodbye pings; the reload in decide() stops everything else.
function silenceTrackers() {
  const w = window as unknown as Win
  for (const id of Object.keys(w.google_tag_manager ?? {})) {
    if (id.startsWith('G-')) w[`ga-disable-${id}`] = true
  }
  try { w.fbq?.('consent', 'revoke') } catch {}
}

const button: CSSProperties = {
  minHeight: 44, padding: '0 20px', borderRadius: 6, border: '1px solid #fff',
  font: 'inherit', fontWeight: 600, cursor: 'pointer', whiteSpace: 'nowrap',
}

export function PrivacyGate({ children, policyHref }: { children: ReactNode; policyHref: string }) {
  // null until mounted: the choice lives in the browser, which the server can't read.
  const [allowed, setAllowed] = useState<boolean | null>(null)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const gpc = (navigator as { globalPrivacyControl?: boolean }).globalPrivacyControl === true
    let stored: string | null = null
    try { stored = localStorage.getItem(KEY) } catch {}
    const denied = gpc || stored === 'denied'
    if (denied) clearTrackingCookies()
    setAllowed(!denied)
    setOpen(!gpc && !stored)
    const show = () => setOpen(true)
    window.addEventListener(OPEN, show)
    return () => window.removeEventListener(OPEN, show)
  }, [])

  function decide(denied: boolean) {
    let saved = false
    try { localStorage.setItem(KEY, denied ? 'denied' : 'granted'); saved = true } catch {}
    // Reload: a tracker still downloading would otherwise start after the opt-out.
    if (denied && allowed) {
      silenceTrackers()
      clearTrackingCookies()
      // Storage blocked: a reload would forget the choice, so just stop here.
      if (saved) return location.reload()
    }
    setAllowed(!denied)
    setOpen(false)
  }

  return (
    <>
      {allowed && children}
      {open && (
        <section
          aria-label="Privacy choices"
          data-nosnippet=""
          style={{
            position: 'fixed', insetInline: 0, bottom: 0, zIndex: 9999, display: 'flex', flexWrap: 'wrap',
            alignItems: 'center', justifyContent: 'center', gap: '8px 24px', padding: '10px 16px',
            background: BAR, color: '#fff', borderTop: '1px solid #4b5259', fontSize: 14, lineHeight: 1.5,
          }}
        >
          <p style={{ margin: 0, maxWidth: 640, color: '#fff' }}>
            {NOTICE} You can opt out anytime.{' '}
            <a href={policyHref} style={{ color: '#fff', textDecoration: 'underline' }}>Privacy Policy</a>
          </p>
          <div style={{ display: 'flex', gap: 12 }}>
            <button type="button" onClick={() => decide(true)} style={{ ...button, background: 'transparent', color: '#fff' }}>Opt out</button>
            <button type="button" onClick={() => decide(false)} style={{ ...button, background: '#fff', color: BAR }}>Accept</button>
          </div>
        </section>
      )}
    </>
  )
}

export function PrivacyChoicesLink({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <button
      type="button"
      className={className}
      style={{ background: 'none', border: 0, padding: 0, minHeight: 24, font: 'inherit', cursor: 'pointer', ...style }}
      onClick={() => window.dispatchEvent(new Event(OPEN))}
    >
      Your Privacy Choices
    </button>
  )
}
