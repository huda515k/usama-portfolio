import { useEffect, useRef, useState } from 'react'
import { sections } from '../data/profile.js'

/*
  VS Code minimap on the right edge (desktop only).
  - Each section is drawn as a block whose height is proportional to its real height.
  - The highlighted "viewport" box shows the part of the page you're looking at.
  - Click or drag anywhere on it to jump there.
  The viewport box moves via a CSS transform written in a rAF loop: no React
  re-render on scroll, so it stays smooth.
*/
export default function Minimap({ active }) {
  const [blocks, setBlocks] = useState([])
  const trackRef = useRef(null)
  const boxRef = useRef(null)
  const dragging = useRef(false)

  // Measure sections (on load and on resize).
  useEffect(() => {
    const measure = () => {
      const docH = document.documentElement.scrollHeight
      setBlocks(sections.map((s) => {
        const el = document.getElementById(s.id)
        if (!el) return null
        const r = el.getBoundingClientRect()
        return { ...s, top: (r.top + window.scrollY) / docH, h: r.height / docH }
      }).filter(Boolean))
    }
    measure()
    const t = setTimeout(measure, 800)             // after fonts/images settle
    window.addEventListener('resize', measure)
    return () => { clearTimeout(t); window.removeEventListener('resize', measure) }
  }, [])

  // Move the viewport box with the scroll position.
  useEffect(() => {
    let ticking = false
    const update = () => {
      ticking = false
      const track = trackRef.current, box = boxRef.current
      if (!track || !box) return
      const docH = document.documentElement.scrollHeight
      const H = track.clientHeight
      box.style.height = `${(window.innerHeight / docH) * H}px`
      box.style.transform = `translateY(${(window.scrollY / docH) * H}px)`
    }
    const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(update) } }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll) }
  }, [blocks])

  const jump = (clientY) => {
    const r = trackRef.current.getBoundingClientRect()
    const p = Math.min(Math.max((clientY - r.top) / r.height, 0), 1)
    const docH = document.documentElement.scrollHeight
    window.scrollTo({ top: p * docH - window.innerHeight / 2 })
  }

  return (
    <div
      className="minimap"
      ref={trackRef}
      aria-hidden="true"
      onPointerDown={(e) => { dragging.current = true; e.currentTarget.setPointerCapture(e.pointerId); jump(e.clientY) }}
      onPointerMove={(e) => { if (dragging.current) jump(e.clientY) }}
      onPointerUp={() => { dragging.current = false }}
    >
      {blocks.map((b) => (
        <div
          key={b.id}
          className={`minimap-block ${b.id === active ? 'is-active' : ''}`}
          style={{ top: `${b.top * 100}%`, height: `${b.h * 100}%` }}
        >
          <span className="minimap-lines" />
          <span className="minimap-label">{b.file}</span>
        </div>
      ))}
      <div className="minimap-box" ref={boxRef} />
    </div>
  )
}
