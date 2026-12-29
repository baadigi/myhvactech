'use client'

import { useOptimistic, useState, useTransition } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { SlidersHorizontal, ChevronDown } from 'lucide-react'
import { BUILDING_TYPES, SYSTEM_TYPES } from '@/lib/constants'
import { cn } from '@/lib/utils'

// The URL is the only source of truth: every control writes to it, and the search
// page (server) reads it. useOptimistic makes the control move before results land.
//
// Not offered, because almost no listing has the data (checked 2026-12-29, 4,906
// listings): tonnage (5), service category (17), response time (6).

const RATING_OPTIONS = [
  { label: 'Any rating', value: '' },
  { label: '4+ stars', value: '4' },
  { label: '4.5+ stars', value: '4.5' },
]

const RADIUS_OPTIONS = [
  { label: 'This city only', value: '' },
  { label: 'Within 10 miles', value: '10' },
  { label: 'Within 25 miles', value: '25' },
  { label: 'Within 50 miles', value: '50' },
  { label: 'Within 100 miles', value: '100' },
]

const FILTER_KEYS = ['buildingType', 'systemType', 'minRating', 'emergency', 'serviceAgreement', 'multiSite', 'radius']

function useSearchUrl() {
  const router = useRouter()
  const [pending, startTransition] = useTransition()
  const [qs, setQs] = useOptimistic(useSearchParams().toString())
  const params = new URLSearchParams(qs)

  const update = (changes: Record<string, string>) => {
    const next = new URLSearchParams(qs)
    for (const [key, value] of Object.entries(changes)) {
      if (value) next.set(key, value)
      else next.delete(key)
    }
    next.delete('page') // a new filter or sort starts at page 1
    startTransition(() => {
      setQs(next.toString())
      router.push(`/search?${next}`, { scroll: false })
    })
  }

  return { params, update, pending }
}

// ─── Sort ─────────────────────────────────────────────────────────────────────

export function SortSelect({ canSortByDistance }: { canSortByDistance: boolean }) {
  const { params, update } = useSearchUrl()
  return (
    <select
      id="sort-select"
      value={params.get('sort') ?? ''}
      onChange={(e) => update({ sort: e.target.value })}
      className="text-sm border border-neutral-200 rounded-lg px-3 py-1.5 bg-white text-neutral-700 focus:outline-none focus:ring-2 focus:ring-primary-500"
    >
      <option value="">Relevance</option>
      <option value="rating">Highest Rated</option>
      <option value="reviews">Most Reviews</option>
      {canSortByDistance && <option value="distance">Nearest First</option>}
    </select>
  )
}

// ─── Toggle Switch ────────────────────────────────────────────────────────────

function ToggleSwitch({
  label,
  description,
  checked,
  onChange,
}: {
  label: string
  description?: string
  checked: boolean
  onChange: () => void
}) {
  return (
    <label className="flex items-center justify-between cursor-pointer">
      <div>
        <span className="text-sm font-medium text-neutral-700">{label}</span>
        {description && <p className="text-xs text-neutral-400">{description}</p>}
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={onChange}
        className={cn(
          'relative inline-flex w-10 h-5.5 rounded-full transition-colors duration-200',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 shrink-0',
          checked ? 'bg-primary-500' : 'bg-neutral-300'
        )}
      >
        <span
          className={cn(
            'absolute top-0.5 w-4.5 h-4.5 bg-white rounded-full shadow-sm transition-transform duration-200',
            checked ? 'translate-x-5' : 'translate-x-0.5'
          )}
        />
      </button>
    </label>
  )
}

// ─── Section Header ───────────────────────────────────────────────────────────

function FilterSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h3 className="text-xs font-semibold text-neutral-500 uppercase tracking-wide mb-2">
        {title}
      </h3>
      {children}
    </div>
  )
}

// ─── Divider ─────────────────────────────────────────────────────────────────

const Divider = () => <div className="h-px bg-neutral-200" />

// ─── Main Component ───────────────────────────────────────────────────────────

export default function SearchFilters({
  totalResults,
  canSearchByRadius,
}: {
  totalResults: number
  canSearchByRadius: boolean
}) {
  const { params, update, pending } = useSearchUrl()
  const [mobileOpen, setMobileOpen] = useState(false)

  const list = (key: string) => params.get(key)?.split(',').filter(Boolean) ?? []
  const toggleInList = (key: string, value: string) => {
    const now = list(key)
    update({ [key]: (now.includes(value) ? now.filter((v) => v !== value) : [...now, value]).join(',') })
  }
  const isOn = (key: string) => params.get(key) === 'true'
  const toggle = (key: string) => update({ [key]: isOn(key) ? '' : 'true' })

  const totalFilterCount = FILTER_KEYS.reduce((n, key) => n + list(key).length, 0)

  const checkboxes = (title: string, key: string, options: readonly { value: string; label: string }[]) => (
    <FilterSection title={title}>
      <div className="space-y-1.5">
        {options.map((opt) => (
          <label key={opt.value} className="flex items-center gap-2.5 cursor-pointer group">
            <input
              type="checkbox"
              checked={list(key).includes(opt.value)}
              onChange={() => toggleInList(key, opt.value)}
              className="w-4 h-4 rounded border-neutral-300 text-primary-500 focus:ring-primary-500 accent-primary-500"
            />
            <span className="text-sm text-neutral-700 group-hover:text-neutral-900">{opt.label}</span>
          </label>
        ))}
      </div>
    </FilterSection>
  )

  // Plain function, not a component: a component defined here would remount on
  // every change and drop keyboard focus. `id` keeps the two radio groups apart.
  const filterContent = (id: string) => (
    <div className="space-y-5">
      {checkboxes('Building Type', 'buildingType', BUILDING_TYPES)}
      <Divider />
      {checkboxes('System Type', 'systemType', SYSTEM_TYPES)}
      <Divider />

      <FilterSection title="Minimum Rating">
        <div className="space-y-1.5">
          {RATING_OPTIONS.map((opt) => (
            <label key={opt.value} className="flex items-center gap-2.5 cursor-pointer group">
              <input
                type="radio"
                name={`${id}-min-rating`}
                checked={(params.get('minRating') ?? '') === opt.value}
                onChange={() => update({ minRating: opt.value })}
                className="w-4 h-4 border-neutral-300 text-primary-500 focus:ring-primary-500 accent-primary-500"
              />
              <span className="text-sm text-neutral-700 group-hover:text-neutral-900">{opt.label}</span>
            </label>
          ))}
        </div>
      </FilterSection>

      <Divider />

      {canSearchByRadius && (
        <>
          <FilterSection title="Search Radius">
            <select
              aria-label="Search radius"
              value={params.get('radius') ?? ''}
              onChange={(e) =>
                // "Nearest" only means something with a radius
                update({ radius: e.target.value, ...(!e.target.value && params.get('sort') === 'distance' && { sort: '' }) })
              }
              className="w-full text-sm border border-neutral-200 rounded-lg px-3 py-2 bg-white text-neutral-700 focus:outline-none focus:ring-2 focus:ring-primary-500"
            >
              {RADIUS_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </FilterSection>
          <Divider />
        </>
      )}

      <div className="space-y-3">
        <ToggleSwitch
          label="24/7 Emergency Response"
          description="Available around the clock"
          checked={isOn('emergency')}
          onChange={() => toggle('emergency')}
        />
        <ToggleSwitch
          label="Offers Service Agreements"
          description="Preventive maintenance contracts"
          checked={isOn('serviceAgreement')}
          onChange={() => toggle('serviceAgreement')}
        />
        <ToggleSwitch
          label="Multi-Site Coverage"
          description="Manages multiple properties"
          checked={isOn('multiSite')}
          onChange={() => toggle('multiSite')}
        />
      </div>

      <button
        type="button"
        onClick={() => update(Object.fromEntries([...FILTER_KEYS, 'sort'].map((key) => [key, ''])))}
        className="w-full text-sm text-neutral-500 hover:text-neutral-700 underline underline-offset-2 transition-colors"
      >
        Reset filters
      </button>
    </div>
  )

  const countBadge = totalFilterCount > 0 && (
    <span className="bg-primary-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
      {totalFilterCount}
    </span>
  )

  return (
    <>
      {/* Desktop sidebar */}
      <div className="hidden lg:block bg-white rounded-xl border border-neutral-200 p-4 shadow-sm">
        <div className="flex items-center gap-2 mb-4">
          <SlidersHorizontal size={16} className="text-neutral-500" aria-hidden="true" />
          <h2 className="text-sm font-semibold text-neutral-900">Filters</h2>
          <span className="ml-auto text-xs text-neutral-500">{pending && 'Updating…'}</span>
          {countBadge}
        </div>
        {filterContent('desktop')}
      </div>

      {/* Mobile collapsible */}
      <div className="lg:hidden bg-white rounded-xl border border-neutral-200 shadow-sm">
        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          className="w-full flex items-center justify-between px-4 py-3 text-sm font-medium text-neutral-900"
          aria-expanded={mobileOpen}
        >
          <div className="flex items-center gap-2">
            <SlidersHorizontal size={15} className="text-neutral-500" aria-hidden="true" />
            Filters
            {countBadge}
          </div>
          <ChevronDown
            size={16}
            className={cn('text-neutral-400 transition-transform', mobileOpen && 'rotate-180')}
            aria-hidden="true"
          />
        </button>
        {mobileOpen && (
          <div className="px-4 pb-4 border-t border-neutral-100">
            <div className="pt-4">{filterContent('mobile')}</div>
            {/* Results sit below this long panel, so give a way straight to them */}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false)
                window.scrollTo({ top: 0 })
              }}
              className="sticky bottom-3 mt-4 w-full min-h-11 rounded-lg bg-primary-500 text-white text-sm font-semibold hover:bg-primary-600 transition-colors"
            >
              {pending ? 'Updating…' : `Show ${totalResults} contractor${totalResults !== 1 ? 's' : ''}`}
            </button>
          </div>
        )}
      </div>
    </>
  )
}
