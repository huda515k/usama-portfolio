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
  - Client work below: a 3-column grid; each cell opens the client's live site in a new tab.
  - Buttons: "View project" when the project has a public `url` in profile.js;
    otherwise "Discuss a build like this", which jumps to the contact section.
    None of the six has a public link yet (none on his old site or CV), so add
    `url: 'https://...'` to a project in profile.js and its button switches by itself.
    Plus "Book a call" (Google Calendar).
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
                {p.url ? (
                  <a className="btn btn-light" href={p.url} target="_blank" rel="noopener noreferrer">
                    View project <span aria-hidden="true">↗</span>
                  </a>
                ) : (
                  <a className="btn btn-light" href="#contact">
                    Discuss a build like this <span aria-hidden="true">→</span>
                  </a>
                )}
                <a className="btn btn-ghost" href={profile.bookCall} target="_blank" rel="noopener noreferrer">
                  Book a call <span aria-hidden="true">↗</span>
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
          {clients.map((c) => {
            const inner = (
              <>
                <div className="client-img"><img src={c.image} alt="" loading="lazy" /></div>
                <figcaption>
                  {c.name}
                  <span className="client-go">{c.url ? <>Visit site <span aria-hidden="true">↗</span></> : 'Private build'}</span>
                </figcaption>
              </>
            )
            return c.url ? (
              <a className="client is-link" key={c.name} href={c.url} target="_blank" rel="noopener noreferrer" aria-label={`${c.name}: visit the live site (opens in a new tab)`}>
                {inner}
              </a>
            ) : (
              <figure className="client" key={c.name}>{inner}</figure>
            )
          })}
        </div>
      </div>
    </section>
  )
}
