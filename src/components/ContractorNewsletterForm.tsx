'use client'

import { useState } from 'react'
import { ArrowRight, Loader2, Mail } from 'lucide-react'
import { trackEvent } from '@/lib/analytics'

const labelCls = 'block text-sm font-medium text-neutral-700 mb-1.5'
const fieldCls =
  'w-full rounded-lg border border-neutral-200 bg-white px-3.5 py-2.5 text-sm text-neutral-900 ' +
  'placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-300'

interface Props {
  /** Page or section that hosted the form — stored as GHL source. */
  source: string
  /** Compact = single-row email + company; default = stacked fields. */
  compact?: boolean
}

export default function ContractorNewsletterForm({ source, compact = false }: Props) {
  const [email, setEmail] = useState('')
  const [companyName, setCompanyName] = useState('')
  const [status, setStatus] = useState<'idle' | 'sending' | 'done' | 'error'>('idle')
  const [msg, setMsg] = useState('')

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('sending')
    setMsg('')
    try {
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email,
          companyName: companyName || null,
          source,
        }),
      })
      if (!res.ok) {
        const d = await res.json().catch(() => ({}))
        throw new Error(d.error || 'Something went wrong')
      }
      setStatus('done')
      trackEvent('newsletter_optin_submitted', { form_source: source })
    } catch (err) {
      setStatus('error')
      setMsg(err instanceof Error ? err.message : 'Something went wrong')
    }
  }

  if (status === 'done') {
    return (
      <p className="text-sm text-accent-700 bg-accent-50 border border-accent-200 rounded-lg px-4 py-3">
        You&apos;re on the list. We&apos;ll send commercial HVAC market updates and listing tips — no residential noise.
      </p>
    )
  }

  return (
    <form onSubmit={submit} className={compact ? 'flex flex-col sm:flex-row gap-3' : 'space-y-4'}>
      <div className={compact ? 'flex-1 min-w-0' : undefined}>
        <label className={labelCls} htmlFor={`nl-email-${source}`}>
          Work email
        </label>
        <input
          id={`nl-email-${source}`}
          type="email"
          required
          autoComplete="email"
          placeholder="you@yourhvacco.com"
          className={fieldCls}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </div>
      <div className={compact ? 'flex-1 min-w-0' : undefined}>
        <label className={labelCls} htmlFor={`nl-company-${source}`}>
          Company name <span className="text-neutral-400 font-normal">(optional)</span>
        </label>
        <input
          id={`nl-company-${source}`}
          type="text"
          autoComplete="organization"
          placeholder="Your commercial HVAC company"
          className={fieldCls}
          value={companyName}
          onChange={(e) => setCompanyName(e.target.value)}
        />
      </div>

      {status === 'error' && (
        <p className={`text-sm text-red-600 ${compact ? 'sm:col-span-full' : ''}`}>{msg}</p>
      )}

      <div className={compact ? 'flex items-end' : undefined}>
        <button
          type="submit"
          disabled={status === 'sending'}
          className="inline-flex items-center justify-center gap-2 bg-primary-600 text-white font-semibold text-sm px-5 py-2.5 rounded-xl hover:bg-primary-700 disabled:opacity-60 transition-colors w-full sm:w-auto"
        >
          {status === 'sending' ? (
            <>
              <Loader2 size={16} className="animate-spin" aria-hidden="true" />
              Subscribing…
            </>
          ) : (
            <>
              <Mail size={16} aria-hidden="true" />
              Get contractor updates
              <ArrowRight size={14} aria-hidden="true" />
            </>
          )}
        </button>
      </div>
    </form>
  )
}
