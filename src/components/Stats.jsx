import { useEffect, useRef, useState } from 'react'
import { stats } from '../data/profile.js'

/*
  Compact stat strip that counts up from 0 once it's on screen.
  The count uses an ease-out curve: fast at first, slowing near the final number.
*/
function Counter({ value, prefix = '', suffix = '', run }) {
  const [n, setN] = useState(0)
  useEffect(() => {
    if (!run) return
    let raf
    const start = performance.now()
    const dur = 1400
    const step = (now) => {
      const t = Math.min((now - start) / dur, 1)
      const eased = 1 - Math.pow(1 - t, 3)
      setN(Math.round(value * eased))
      if (t < 1) raf = requestAnimationFrame(step)
    }
    raf = requestAnimationFrame(step)
    return () => cancelAnimationFrame(raf)
  }, [run, value])
  return <>{prefix}{n}{suffix}</>
}

export default function Stats() {
  const ref = useRef(null)
  const [run, setRun] = useState(false)
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setRun(true); io.disconnect() } })
    if (ref.current) io.observe(ref.current)
    return () => io.disconnect()
  }, [])

  return (
    <div className="stats" ref={ref}>
      {stats.map((s, i) => (
        <div className="card stat glow" key={s.label} style={{ animationDelay: `${0.4 + i * 0.08}s` }}>
          <div className="stat-value"><Counter {...s} run={run} /></div>
          <div className="stat-label">{s.label}</div>
        </div>
      ))}
    </div>
  )
}
