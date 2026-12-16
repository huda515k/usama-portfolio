import { projects } from '../data/profile.js'

/*
  The right half of the About editor: a live "output" pane, like VS Code's
  side-by-side preview. It reacts to whatever file is being typed:

    about.ts    → a profile card that fills in field by field
    projects.py → project cards that pop in as each Project(...) line is typed
    README.md   → the markdown rendered, block by block

  How it stays in sync: CodeIntro passes `line`, the index of the line currently
  being typed (or the last line + 1 once the file is finished). Every item below
  has an `at` number: the line that "creates" it. An item shows once typing has
  reached that line. Items mount fresh, so their CSS pop-in animation plays.
*/

const show = (line, at) => line >= at

function AboutPreview({ line }) {
  return (
    <div className="pv-about">
      <div className="pv-run">▶ node about.ts</div>
      {show(line, 1) && (
        <div className="pv-profile pv-in">
          <img src="/usama.webp" alt="" width="56" height="56" />
          <div>
            {show(line, 2) ? <div className="pv-name pv-in">M. Usama <span>(Sam)</span></div> : <div className="pv-skel" />}
            {show(line, 3) ? <div className="pv-role pv-in">Senior Full-Stack AI/ML Engineer</div> : <div className="pv-skel short" />}
            {show(line, 4) && <div className="pv-loc pv-in">📍 Lahore, Pakistan</div>}
          </div>
        </div>
      )}
      {show(line, 5) && (
        <div className="pv-kpis pv-in">
          <div><b>7+</b><span>years</span></div>
          <div><b>75+</b><span>projects shipped</span></div>
        </div>
      )}
      {[
        [6, 'focus', ['GenAI', 'LLMs', 'RAG', 'Agents'], 'lav'],
        [7, 'stack', ['Python', 'FastAPI', 'React', 'Next.js'], 'teal'],
        [8, 'cloud', ['AWS', 'Azure', 'Kubernetes'], 'pink'],
      ].map(([at, label, items, tone]) => show(line, at) && (
        <div className={`pv-row pv-in tone-${tone}`} key={label}>
          <span className="pv-label">{label}</span>
          <div className="pv-chips">{items.map((t, i) => <span key={t} style={{ animationDelay: `${i * 70}ms` }}>{t}</span>)}</div>
        </div>
      ))}
      {show(line, 9) && <div className="pv-now pv-in"><span className="sb-dot" />now · Senior AI/ML Engineer @ Virtusa</div>}
      {show(line, 12) && (
        <div className="pv-ship pv-in">
          <span>✓ shipping your next product</span>
          <div className="pv-bar"><i /></div>
        </div>
      )}
    </div>
  )
}

function ProjectsPreview({ line }) {
  return (
    <div className="pv-projects">
      <div className="pv-run">▶ python projects.py</div>
      <div className="pv-grid">
        {projects.slice(0, 6).map((p, i) => show(line, 4 + i) ? (
          <div className="pv-card pv-in" key={p.name} style={{ '--a': p.accent }}>
            <div className="pv-thumb"><img src={p.image} alt="" loading="lazy" /></div>
            <div className="pv-card-name">{p.name}</div>
            <div className="pv-card-tag">{p.tag}</div>
          </div>
        ) : <div className="pv-card is-empty" key={p.name} />)}
      </div>
      {show(line, 12) && (
        <div className="pv-row pv-in tone-teal">
          <span className="pv-label">clients</span>
          <div className="pv-chips">{['Charity Stars', 'Foods Home', 'Hotel Treats', '+3'].map((t, i) => <span key={t} style={{ animationDelay: `${i * 70}ms` }}>{t}</span>)}</div>
        </div>
      )}
    </div>
  )
}

function ReadmePreview({ line }) {
  return (
    <div className="pv-md">
      {show(line, 0) && <h3 className="pv-in">Sam · AI/ML + Full-Stack Engineer</h3>}
      {show(line, 2) && <blockquote className="pv-in">Models that think. Products that ship.</blockquote>}
      {show(line, 4) && <h4 className="pv-in">Quick start</h4>}
      {show(line, 5) && <pre className="pv-in"><span className="c-muted">$</span> sam build --idea "yours" --deploy aws</pre>}
      {show(line, 7) && <h4 className="pv-in">Highlights</h4>}
      <ul>
        {show(line, 8) && <li className="pv-in">7+ years, 75+ projects shipped</li>}
        {show(line, 9) && <li className="pv-in">RAG, multi-agent and voice AI in production</li>}
        {show(line, 10) && <li className="pv-in">BS Computer Science, UET (scholarship)</li>}
      </ul>
      {show(line, 12) && <a className="pv-in pv-mail" href="mailto:dev.usama.rehman@gmail.com">Contact → dev.usama.rehman@gmail.com</a>}
    </div>
  )
}

export default function CodePreview({ file, line }) {
  return (
    <div className="pv" aria-hidden="true">
      <div className="pv-head">
        <span className="pv-dot" /> PREVIEW <span className="pv-file">{file}</span>
      </div>
      <div className="pv-body" key={file}>
        {file === 'about.ts' && <AboutPreview line={line} />}
        {file === 'projects.py' && <ProjectsPreview line={line} />}
        {file === 'README.md' && <ReadmePreview line={line} />}
      </div>
    </div>
  )
}
