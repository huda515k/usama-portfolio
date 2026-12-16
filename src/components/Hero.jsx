import Portrait from './Portrait.jsx'
import { lazy, Suspense } from 'react'
// Three.js is ~180 kB, so the planet loads in its own chunk after the page paints
const TechPlanet = lazy(() => import('./TechPlanet.jsx'))
import { profile, heroModes } from '../data/profile.js'

/*
  Split hero: Three.js tech planet + headline on the left, Usama's portrait on the right.
  It sits inside .fold together with <Stats />, so hero + stats exactly fill the first
  screen (see .fold in styles.css).
*/
export default function Hero({ mode, setMode }) {
  return (
    <section className="hero" id="top">
      <div className="hero-left">
        <div className="glass">
          <Suspense fallback={null}><TechPlanet mode={mode} /></Suspense>
        </div>

        <div className="hero-copy">
          <p className="hero-eyebrow">{profile.eyebrow}</p>
          <h1 className="hero-title">Models that think.</h1>
          <p className="hero-serif">Products that ship.</p>
          <p className="hero-line" aria-live="polite" key={mode}>{heroModes[mode].line}</p>
          <div className="hero-actions">
            <div className="toggle" role="group" aria-label="Choose a focus">
              <span className="toggle-pill" style={{ transform: `translateX(${mode === 'ai' ? 0 : 100}%)` }} aria-hidden="true" />
              {Object.entries(heroModes).map(([key, m]) => (
                <button
                  key={key}
                  type="button"
                  className={mode === key ? 'is-active' : ''}
                  aria-pressed={mode === key}
                  onClick={() => setMode(key)}
                >
                  {m.label}
                </button>
              ))}
            </div>
            <a href="#work" className="hero-link">View work <span aria-hidden="true">→</span></a>
          </div>
        </div>
      </div>

      <div className="hero-right">
        <Portrait />
      </div>
    </section>
  )
}
