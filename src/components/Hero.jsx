import { lazy, Suspense } from 'react'
import { profile, heroModes } from '../data/profile.js'
// Three.js is ~180 kB, so the planet loads in its own chunk after the page paints
const TechPlanet = lazy(() => import('./TechPlanet.jsx'))

/*
  "Orbit stage" hero: the tech planet sits centre stage, its orbits stretching
  across the full width, with the headline centred underneath.
  It sits inside .fold together with <Stats />; on wide screens the two stat
  cards are pinned to the bottom corners of the fold (see .fold .stats in
  styles.css), so hero + stats still fill exactly one screen.
*/
export default function Hero({ mode, setMode }) {
  return (
    <section className="hero hero-stage" id="top">
      <div className="stage-planet">
        <Suspense fallback={null}><TechPlanet mode={mode} /></Suspense>
      </div>

      <div className="hero-copy stage-copy">
        {/* who this is: his name first, then the role line */}
        <p className="hero-name">
          <strong>{profile.name} <span>({profile.nickname})</span></strong>
          <span className="hero-name-sep" aria-hidden="true" />
          <span className="hero-eyebrow">{profile.eyebrow}</span>
        </p>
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
    </section>
  )
}
