import { useEffect, useMemo, useRef, useState } from 'react'
import { editorFiles } from '../data/profile.js'
import CodePreview from './CodePreview.jsx'

/*
  VS Code window that types about.ts → projects.py → README.md, forever.

  The loop is a tiny state machine driven by one timer:
    typing  → add ~6 characters every 20ms (a file takes ~2s) until it is complete
    holding → wait ~3s so people can read the code and its preview
    then    → switch to the next tab and start typing again
  With `preview`, a live output pane (CodePreview) sits to the right of the code
  and builds up in step with the typing.
  Clicking a tab jumps straight to that file and types it.
  The timer is skipped while the editor is off-screen or the browser tab is hidden,
  so it only "plays while the user stays on the page" and costs nothing otherwise.
*/

const TICK = 20
const CHARS_PER_TICK = 6
const HOLD_TICKS = Math.round(3000 / TICK)

// Pre-compute where every line starts in the file (+1 per line for the newline).
function measure(file) {
  const starts = []
  let pos = 0
  for (const segs of file.lines) {
    starts.push(pos)
    pos += segs.reduce((n, s) => n + s[0].length, 0) + 1
  }
  return { starts, total: pos - 1 }
}

export default function CodeIntro({ preview = false }) {
  const metrics = useMemo(() => editorFiles.map(measure), [])
  const reduce = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

  const [fileIdx, setFileIdx] = useState(0)
  const [typed, setTyped] = useState(reduce ? metrics[0].total : 0)
  const state = useRef({ file: 0, typed: 0, hold: 0 })
  const visible = useRef(true)
  const rootRef = useRef(null)

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => { visible.current = e.isIntersecting })
    if (rootRef.current) io.observe(rootRef.current)
    if (reduce) return () => io.disconnect()

    const id = setInterval(() => {
      if (!visible.current || document.hidden) return
      const s = state.current
      const total = metrics[s.file].total
      if (s.typed < total) {
        s.typed = Math.min(total, s.typed + CHARS_PER_TICK + (Math.random() < 0.4 ? 2 : 0))
        setTyped(s.typed)
      } else if (s.hold < HOLD_TICKS) {
        s.hold++
      } else {
        s.file = (s.file + 1) % editorFiles.length
        s.typed = 0
        s.hold = 0
        setFileIdx(s.file)
        setTyped(0)
      }
    }, TICK)
    return () => { clearInterval(id); io.disconnect() }
  }, [metrics, reduce])

  const openFile = (i) => {
    state.current = { file: i, typed: reduce ? metrics[i].total : 0, hold: 0 }
    setFileIdx(i)
    setTyped(state.current.typed)
  }

  const file = editorFiles[fileIdx]
  const { starts } = metrics[fileIdx]

  // Line currently being typed (drives the cursor, highlight and Ln/Col).
  let current = file.lines.length - 1
  for (let i = 0; i < file.lines.length; i++) {
    const len = file.lines[i].reduce((n, s) => n + s[0].length, 0)
    if (typed < starts[i] + len + 1) { current = i; break }
  }
  const currentLen = file.lines[current].reduce((n, s) => n + s[0].length, 0)
  const col = Math.min(Math.max(typed - starts[current], 0), currentLen) + 1

  return (
    <div className="vsc" ref={rootRef} aria-label={`Code editor showing ${file.name}`}>
      <div className="vsc-title">
        <span className="term-dot" /><span className="term-dot" /><span className="term-dot" />
        <span className="vsc-title-text">{file.name} · sam-portfolio</span>
        <button type="button" className="vsc-replay" onClick={() => openFile(fileIdx)}>↻ replay</button>
      </div>

      <div className="vsc-body">
        <div className="vsc-activity" aria-hidden="true">
          <svg viewBox="0 0 24 24" className="is-active"><path d="M4 4h10l6 6v10H4z" /><path d="M14 4v6h6" /></svg>
          <svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="6" /><path d="M20 20l-4.5-4.5" /></svg>
          <svg viewBox="0 0 24 24"><circle cx="6" cy="6" r="2.5" /><circle cx="6" cy="18" r="2.5" /><circle cx="18" cy="9" r="2.5" /><path d="M6 8.5v7M18 11.5c0 4-12 2-12 4" /></svg>
          <svg viewBox="0 0 24 24"><rect x="4" y="4" width="7" height="7" rx="1" /><rect x="13" y="4" width="7" height="7" rx="1" /><rect x="4" y="13" width="7" height="7" rx="1" /><rect x="13" y="13" width="7" height="7" rx="1" /></svg>
        </div>

        <div className="vsc-main">
          <div className="vsc-tabs" role="tablist" aria-label="Open files">
            {editorFiles.map((f, i) => (
              <button
                key={f.name}
                type="button"
                role="tab"
                aria-selected={i === fileIdx}
                className={`vsc-tab ${i === fileIdx ? 'is-active' : ''}`}
                onClick={() => openFile(i)}
              >
                <span className={f.badge[1]}>{f.badge[0]}</span> {f.name}
              </button>
            ))}
          </div>
          <div className="vsc-crumbs">{file.crumbs}</div>

          <div className={preview ? 'vsc-split' : undefined}>
          <div className="vsc-code" key={file.name}>
            {file.lines.map((segs, i) => {
              if (typed < starts[i]) return null
              let left = typed - starts[i]
              return (
                <div className={`vsc-line ${i === current ? 'is-current' : ''}`} key={i}>
                  <span className="vsc-num">{i + 1}</span>
                  <span className="vsc-text">
                    {segs.map(([text, cls], j) => {
                      const take = Math.max(0, Math.min(left, text.length))
                      left -= take
                      return take ? <span className={cls} key={j}>{text.slice(0, take)}</span> : null
                    })}
                    {i === current && <span className="vsc-cursor" aria-hidden="true" />}
                  </span>
                </div>
              )
            })}
          </div>
          {preview && <CodePreview file={file.name} line={current} />}
          </div>
        </div>
      </div>

      <div className="vsc-status">
        <span>⎇ main</span>
        <span>✓ 0 problems</span>
        <span className="vsc-status-right">Ln {current + 1}, Col {col}</span>
        <span>{file.lang}</span>
      </div>
    </div>
  )
}
