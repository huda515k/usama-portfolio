import { useCallback, useEffect, useState } from 'react'
import Nav from './components/Nav.jsx'
import Hero from './components/Hero.jsx'
import Stats from './components/Stats.jsx'
import About from './components/About.jsx'
import Projects from './components/Projects.jsx'
import Career from './components/Career.jsx'
import Skills from './components/Skills.jsx'
import Contact from './components/Contact.jsx'
import CommandPalette from './components/CommandPalette.jsx'
import Minimap from './components/Minimap.jsx'
import StatusBar from './components/StatusBar.jsx'
import { useActiveSection, useCursorGlow } from './hooks.js'

export default function App() {
  const [mode, setMode] = useState('ai')           // hero focus: 'ai' | 'fs'
  const [paletteOpen, setPaletteOpen] = useState(false)
  const [toastMsg, setToastMsg] = useState('')
  const active = useActiveSection()
  useCursorGlow()

  const toast = useCallback((msg) => {
    setToastMsg(msg)
    clearTimeout(window.__toastT)
    window.__toastT = setTimeout(() => setToastMsg(''), 2200)
  }, [])

  // Any component can show a toast with: window.dispatchEvent(new CustomEvent('sam:toast', { detail: 'text' }))
  useEffect(() => {
    const onToast = (e) => toast(e.detail)
    window.addEventListener('sam:toast', onToast)
    return () => window.removeEventListener('sam:toast', onToast)
  }, [toast])

  // ⌘K / Ctrl+K opens the palette from anywhere.
  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setPaletteOpen((o) => !o)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  // Fade sections in as they scroll into view (once each).
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add('is-visible'); io.unobserve(e.target) }
      }),
      { threshold: 0.1 }
    )
    document.querySelectorAll('.reveal').forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  return (
    <div className="page">
      <Nav onOpenPalette={() => setPaletteOpen(true)} />
      <main className="container">
        {/* .fold = first screen: hero + stats always fit together */}
        <div className="fold">
          <Hero mode={mode} setMode={setMode} />
          <Stats />
        </div>
        <About />
        <Projects />
        <Career />
        <Skills />
        <Contact />
      </main>
      <Minimap active={active} />
      <StatusBar active={active} onOpenPalette={() => setPaletteOpen(true)} />
      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        setMode={setMode}
        toast={toast}
      />
      <div className={`toast ${toastMsg ? 'is-on' : ''}`} role="status" aria-live="polite">✓ {toastMsg}</div>
    </div>
  )
}
