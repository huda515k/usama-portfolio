import { useEffect, useState } from 'react'
import { sections } from './data/profile.js'

/*
  useActiveSection: which section is currently in the middle of the screen.
  An IntersectionObserver with rootMargin '-45% 0px -50% 0px' only "sees" a thin
  band in the middle of the viewport, so exactly one section counts as active.
  Used by the status bar and the minimap.
*/
export function useActiveSection() {
  const [active, setActive] = useState(sections[0].id)
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) setActive(e.target.id) }),
      { rootMargin: '-45% 0px -50% 0px' }
    )
    sections.forEach((s) => { const el = document.getElementById(s.id); if (el) io.observe(el) })
    return () => io.disconnect()
  }, [])
  return active
}

/*
  useCursorGlow: one pointermove listener for the whole page. It writes the cursor
  position into CSS variables (--mx, --my) on whichever .glow card is under the
  pointer; CSS paints a soft radial highlight there. Cheap: no React re-renders.
*/
export function useCursorGlow() {
  useEffect(() => {
    const onMove = (e) => {
      const card = e.target.closest && e.target.closest('.glow')
      if (!card) return
      const r = card.getBoundingClientRect()
      card.style.setProperty('--mx', `${e.clientX - r.left}px`)
      card.style.setProperty('--my', `${e.clientY - r.top}px`)
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => window.removeEventListener('pointermove', onMove)
  }, [])
}

export function scrollToId(id) {
  const el = document.getElementById(id)
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
}
