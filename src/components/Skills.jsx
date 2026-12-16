import SectionHead from './SectionHead.jsx'
import { skillRows } from '../data/profile.js'

/*
  Skills marquee: three rows of tools sliding sideways, alternating direction.

  How the endless loop works:
  - Each row's track holds the list TWICE, back to back.
  - The track slides left by exactly 50% (= one copy), then snaps back to 0.
    Because the second copy sits exactly where the first one started, the
    snap is invisible and the row looks infinite.
  - A mask fades the left/right edges; hovering a row pauses it so people can read.
*/
export default function Skills() {
  return (
    <section className="section reveal" id="stack">
      <SectionHead file="skills.vec" icon="⋰ " iconClass="c-teal" title="The" serif="toolbox." />
      <div className="mq-legend">
        {skillRows.map((r) => (
          <span key={r.label}><i style={{ background: r.color }} />{r.label}</span>
        ))}
      </div>
      <div className="mq">
        {skillRows.map((r, i) => (
          <div className="mq-row" key={r.label} aria-label={`${r.label}: ${r.items.join(', ')}`}>
            <div
              className={`mq-track ${i % 2 ? 'is-rev' : ''}`}
              style={{ '--dur': `${44 + i * 8}s`, '--c': r.color }}
              aria-hidden="true"
            >
              {[...r.items, ...r.items].map((s, j) => (
                <span className="mq-pill" key={s + j}><i />{s}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
