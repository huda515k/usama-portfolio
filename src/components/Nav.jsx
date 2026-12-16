import { useEffect, useRef, useState } from 'react'
import { profile } from '../data/profile.js'

/*
  Pinned header (position: sticky in CSS) with:
  - a "Search or jump to... ⌘K" pill that opens the command palette
  - a thin gradient line along the bottom that fills as you scroll (reading progress)
  The progress bar is updated by writing a CSS transform directly in a rAF loop,
  not through React state, so scrolling never re-renders the header.
*/
export default function Nav({ onOpenPalette }) {
  const [scrolled, setScrolled] = useState(false)
  const barRef = useRef(null)
  const isMac = typeof navigator !== 'undefined' && /Mac|iPhone|iPad/.test(navigator.platform)

  useEffect(() => {
    let ticking = false
    const update = () => {
      ticking = false
      const max = document.documentElement.scrollHeight - window.innerHeight
      const p = max > 0 ? window.scrollY / max : 0
      if (barRef.current) barRef.current.style.transform = `scaleX(${p})`
      setScrolled(window.scrollY > 8)
    }
    const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(update) } }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll) }
  }, [])

  return (
    <header className={`nav ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="nav-inner">
        <a href="#top" className="nav-name">
          <span className="nav-logo" aria-hidden="true">S_</span>
          {profile.name.replace('M. ', '')} <span className="nav-nick">({profile.nickname})</span>
        </a>
        <nav className="nav-links" aria-label="Main">
          <button type="button" className="nav-search" onClick={onOpenPalette}>
            <span>Search or jump to...</span>
            <kbd>{isMac ? '⌘' : 'Ctrl'} K</kbd>
          </button>
          <a href="#work">Work</a>
          <a href="#career">Career</a>
          <a href="#stack">Stack</a>
          <a href="#contact" className="nav-cta">Let's talk</a>
        </nav>
      </div>
      <div className="nav-progress" ref={barRef} aria-hidden="true" />
    </header>
  )
}
