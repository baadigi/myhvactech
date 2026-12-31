'use client'

import { useEffect } from 'react'

const FOCUS = [250, 520, 930] // y of each system in the 720x1080 drawing
const IDS = ['rtu', 'vrf', 'chw']

/** Pins the #cut section and moves through the building as the visitor scrolls.
 *  Without JS, or with reduced motion, #cut stays a static labelled drawing. */
export default function CutawayScroll() {
  useEffect(() => {
    const cut = document.getElementById('cut')
    const view = cut?.querySelector<HTMLElement>('.view')
    const svg = cut?.querySelector<SVGElement>('.bld')
    const photo = document.querySelector<HTMLElement>('.home .photo img')
    if (!cut || !view || !svg || !photo) return
    const stops = cut.querySelectorAll('.stop')
    const reduced = matchMedia('(prefers-reduced-motion: reduce)')
    const HEAD = 64
    let frame = 0

    const draw = () => {
      frame = 0
      if (!cut.classList.contains('live')) return
      photo.style.transform = `translate3d(0,${-Math.min(scrollY, 600) * 0.07}px,0)`
      const r = cut.getBoundingClientRect()
      const p = Math.max(0, Math.min(1, (HEAD - r.top) / (r.height - (innerHeight - HEAD))))
      const active = p < 0.3 ? 0 : p < 0.67 ? 1 : 2
      const from = p < 0.5 ? 0 : 1
      let k = Math.max(0, Math.min(1, ((p < 0.5 ? p * 2 : (p - 0.5) * 2) - 0.2) / 0.6))
      k = k * k * (3 - 2 * k)
      const focusY = FOCUS[from] + (FOCUS[from + 1] - FOCUS[from]) * k
      const h = svg.clientHeight
      const vh = view.clientHeight
      const y = h <= vh ? (vh - h) / 2 : Math.max(vh - h, Math.min(0, vh / 2 - (focusY * svg.clientWidth) / 720))
      svg.style.transform = `translate3d(0,${y.toFixed(1)}px,0)`
      cut.dataset.on = IDS[active]
      stops.forEach((el, n) => el.classList.toggle('on', n === active))
    }
    const setup = () => {
      const live = !reduced.matches && innerHeight >= 500
      cut.classList.toggle('live', live)
      if (!live) {
        svg.style.transform = ''
        photo.style.transform = ''
        delete cut.dataset.on
      }
      draw()
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(draw)
    }

    setup()
    addEventListener('scroll', onScroll, { passive: true })
    addEventListener('resize', setup)
    reduced.addEventListener('change', setup)
    return () => {
      cancelAnimationFrame(frame)
      removeEventListener('scroll', onScroll)
      removeEventListener('resize', setup)
      reduced.removeEventListener('change', setup)
    }
  }, [])
  return null
}
