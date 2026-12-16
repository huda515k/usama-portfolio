import { useEffect, useRef, useState } from 'react'
import SectionHead from './SectionHead.jsx'
import { checkpoints, commits } from '../data/profile.js'

/*
  Career = rising growth curve with checkpoints + git diff panel, and a git branch graph.
  - Hover / focus / click a checkpoint: the diff panel shows what that role added
    (+ green) or changed (~ yellow), like `git diff` between two versions of Sam.
  - Until someone interacts, the checkpoints step through on their own (every 3.2s).
  - The branch graph draws its lines on scroll-in; Mindvista is a side branch merged
    back into main, matching the real dates (it overlaps Virtusa).
*/
export default function Career() {
  const [sel, setSel] = useState(checkpoints.length - 1)
  const [touched, setTouched] = useState(false)
  const rootRef = useRef(null)
  const visible = useRef(false)

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => { visible.current = e.isIntersecting }, { threshold: 0.25 })
    if (rootRef.current) io.observe(rootRef.current)
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    if (touched) return
    const id = setInterval(() => {
      if (visible.current && !document.hidden) setSel((s) => (s + 1) % checkpoints.length)
    }, 3200)
    return () => clearInterval(id)
  }, [touched])

  const pick = (i) => { setTouched(true); setSel(i) }
  const c = checkpoints[sel]
  const prev = sel ? checkpoints[sel - 1].id : 'init'

  return (
    <section className="section reveal" id="career" ref={rootRef}>
      <SectionHead file="career.log" icon="≡ " iconClass="c-pink" title="Every role," serif="a diff." />

      <div className="career">
        {/* loss curve + diff */}
        <div className="career-main card glow">
          <div className="chart-meta">
            <span>run: career · epochs 2018 → now</span>
            <span><span className="sb-dot" /> hover a checkpoint</span>
          </div>
          <div className="chart">
            <svg aria-hidden="true" viewBox="0 0 1000 260" preserveAspectRatio="none">
              <defs>
                <linearGradient id="loss" x1="0" x2="1">
                  <stop offset="0" stopColor="#5eead4" />
                  <stop offset=".5" stopColor="#c4b5fd" />
                  <stop offset="1" stopColor="#f0abfc" />
                </linearGradient>
                <linearGradient id="lossFill" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0" stopColor="rgba(196,181,253,.16)" />
                  <stop offset="1" stopColor="rgba(196,181,253,0)" />
                </linearGradient>
              </defs>
              <path className="loss-fill" d="M0,240 C80,220 120,170 200,150 C260,135 300,140 380,110 C460,82 520,90 600,65 C680,48 720,55 800,38 C880,26 940,28 1000,22 L1000,260 L0,260 Z" fill="url(#lossFill)" />
              <path className="loss-line" d="M0,240 C80,220 120,170 200,150 C260,135 300,140 380,110 C460,82 520,90 600,65 C680,48 720,55 800,38 C880,26 940,28 1000,22" fill="none" stroke="url(#loss)" strokeWidth="3" vectorEffect="non-scaling-stroke" />
            </svg>
            {checkpoints.map((k, i) => (
              <button
                key={k.id}
                type="button"
                className={`ckpt ${i === sel ? 'is-sel' : ''}`}
                style={{ left: `${k.x}%`, top: `${k.y}%` }}
                onMouseEnter={() => pick(i)}
                onFocus={() => pick(i)}
                onClick={() => pick(i)}
                aria-label={`${k.company}, ${k.role}`}
              >
                <span className="ckpt-dot" />
                <span className="ckpt-id">{k.id}</span>
              </button>
            ))}
          </div>
          <div className="chart-axis"><span>2018</span><span>2020</span><span>2022</span><span>2024</span><span>2026</span></div>

          <div className="diff" key={c.id}>
            <div className="diff-head">
              diff --git a/sam@{prev} b/sam@{c.id}
              <span className="diff-who"><b>{c.company}</b> · {c.role} · {c.dates}</span>
            </div>
            <div className="diff-body">
              {c.diff.map(([sign, text], i) => (
                <div className={`diff-line ${sign === '+' ? 'is-add' : 'is-mod'}`} key={text} style={{ animationDelay: `${i * 0.08}s` }}>
                  <span className="diff-sign">{sign}</span>{text}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* git branch graph */}
        <div className="gitg card glow">
          <div className="chart-meta"><span>git log --graph --oneline</span></div>
          <div className="gitg-body">
            <span className="gitg-main" aria-hidden="true" />
            <span className="gitg-branch" aria-hidden="true" />
            {commits.map((g) => (
              <div className={`gitg-row ${g.lane ? 'is-branch' : ''}`} key={g.hash}>
                <span className={`gitg-dot ${g.head ? 'is-head' : ''} ${g.lane ? 'is-branch' : ''}`} />
                <div className="gitg-text">
                  <div className="gitg-hash">
                    <span className="c-pink">{g.hash}</span>
                    {g.ref && <span className={`gitg-ref ${g.head ? 'is-head' : ''}`}>{g.ref}</span>}
                  </div>
                  <div className="gitg-msg">{g.msg}</div>
                  <div className="gitg-when">{g.when}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

    </section>
  )
}
