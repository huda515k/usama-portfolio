import SectionHead from './SectionHead.jsx'
import { projects, clients, profile } from '../data/profile.js'

/*
  Projects as case-study cards (layout inspired by Abdullah's portfolio):
  text on one side, the project image (which carries its own window frame) on the other,
  sides alternating card to card.

  Animation:
  - Stacking: every card is `position: sticky` with a slightly larger `top`
    than the one before (--i), so as you scroll each card slides up and stacks
    on top of the previous one like a deck. Pure CSS, no scroll listeners.
  - Hover: the screenshot slowly zooms and the card border picks up the
    project's accent colour (--c).
  - Client work below uses the real covers in a 3-column grid.
*/
export default function Projects() {
  return (
    <section className="section reveal" id="work">
      <SectionHead file="projects/" icon="▸ " iconClass="c-lav" title="Selected" serif="work." />

      <div className="cases">
        {projects.map((p, i) => (
          <article
            className={`case ${i % 2 ? 'is-flip' : ''}`}
            id={`project-${i}`}
            key={p.file}
            style={{ '--i': i, '--c': p.accent }}
          >
            <div className="case-text">
              <div className="case-kicker">
                <span>{String(i + 1).padStart(2, '0')}</span>
                {p.tag}
              </div>
              <h3 className="case-title">{p.name}</h3>
              <p className="case-line">{p.line}</p>
              <p className="case-desc">{p.desc}</p>
              <div className="case-tags">
                {p.stack.map((s) => <span key={s}>{s}</span>)}
              </div>
              <div className="case-actions">
                <a
                  className="btn btn-light"
                  href={`mailto:${profile.email}?subject=${encodeURIComponent(`About ${p.name}`)}`}
                >
                  Discuss a build like this <span aria-hidden="true">→</span>
                </a>
              </div>
            </div>

            <div className="case-shot">
              <div className="shot">
                <img src={p.image} alt={`${p.name} preview`} loading="lazy" />
              </div>
            </div>
          </article>
        ))}
      </div>

      <div className="clients">
        <div className="clients-head">
          <h3>Also shipped for clients</h3>
          <span>75+ projects shipped</span>
        </div>
        <div className="clients-grid">
          {clients.map((c) => (
            <figure className="client" key={c.name}>
              <div className="client-img"><img src={c.image} alt={`${c.name} website`} loading="lazy" /></div>
              <figcaption>{c.name}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
