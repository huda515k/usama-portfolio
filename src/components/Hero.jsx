import { lazy, Suspense } from 'react'
import { profile, heroModes } from '../data/profile.js'
import Stats from './Stats.jsx'
import ClientTicker, { ClientStrip } from './ClientTicker.jsx'
// Three.js is ~180 kB, so the planet loads in its own chunk after the page paints
const TechPlanet = lazy(() => import('./TechPlanet.jsx'))

/*
  "Balanced" hero (prototype D2):
  LEFT  : his name + role, the headline, the focus toggle, then the proof:
          two count-up stats + a card cycling through his clients, and a strip
          of client names scrolling past.
  RIGHT : the tech planet filling the column, with an "available" tag near the
          top and a "Now: Senior AI/ML Engineer @ Virtusa" card in the corner.
  The whole thing lives in .fold, sized to fill exactly one screen.
*/
export default function Hero({ mode, setMode }) {
  return (
    <section className="hero hero-balanced" id="top">
      <div className="hero-copy hb-copy">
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

        <div className="hb-proof">
          <Stats />
          <ClientTicker />
        </div>
        <ClientStrip />
      </div>

      <div className="hb-right">
        <div className="hb-planet">
          <Suspense fallback={null}><TechPlanet mode={mode} /></Suspense>
        </div>
        <p className="hb-avail"><span className="sb-dot" aria-hidden="true" /> available for projects</p>
        <div className="card hb-now">
          <span className="hb-now-tag"><span className="sb-dot" aria-hidden="true" /> NOW</span>
          <strong>{profile.now.role}</strong>
          <span>@ {profile.now.company} · {profile.now.city}</span>
        </div>
      </div>
    </section>
  )
}
