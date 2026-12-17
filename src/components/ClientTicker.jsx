import { useEffect, useState } from 'react'
import { clients } from '../data/profile.js'

/*
  Two small pieces of proof for the hero, both built from `clients` in profile.js.

  ClientTicker: a card that cycles through his client builds every ~2.4s.
    The whole card is a link to the live site (new tab) when the client has a url;
    a client without one shows "private build" and isn't clickable.
    Hovering or focusing the card pauses the cycling, so you can actually click it.
  ClientStrip: the client names scrolling past in a pill, edges faded with a mask.
    The list is rendered twice and slid left by 50%, so the loop has no seam.
    Hover pauses it too.
  Both stand still for visitors who turned on "reduce motion".
*/
const reduceMotion = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
const firstLinked = Math.max(0, clients.findIndex((c) => c.url))

export default function ClientTicker() {
  const [i, setI] = useState(firstLinked)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (paused || reduceMotion()) return
    const id = setInterval(() => setI((n) => (n + 1) % clients.length), 2400)
    return () => clearInterval(id)
  }, [paused])

  const c = clients[i]
  const body = (
    <>
      <span className="hb-client-head">
        <span>Shipped for</span>
        <span className="hb-client-count">{i + 1}/{clients.length}</span>
      </span>
      <span className="hb-client-name" key={c.name}>{c.name}</span>
      <span className="hb-client-kind">
        {c.kind} · {c.url ? <span className="c-lav">visit <span aria-hidden="true">↗</span></span> : 'private build'}
      </span>
    </>
  )
  const hold = {
    onMouseEnter: () => setPaused(true), onMouseLeave: () => setPaused(false),
    onFocus: () => setPaused(true), onBlur: () => setPaused(false),
  }
  return c.url ? (
    <a className="card stat hb-client" href={c.url} target="_blank" rel="noopener noreferrer"
       aria-label={`Shipped for ${c.name}: visit the live site (opens in a new tab)`} {...hold}>{body}</a>
  ) : (
    <div className="card stat hb-client" {...hold}>{body}</div>
  )
}

export function ClientStrip() {
  const row = (copy) => clients.map((c) => (
    c.url
      ? <a key={c.name + copy} href={c.url} target="_blank" rel="noopener noreferrer" tabIndex={copy ? -1 : 0}>{c.name}</a>
      : <span key={c.name + copy}>{c.name}</span>
  ))
  return (
    <div className="hb-strip" aria-label="Clients">
      <div className="hb-strip-track">
        {row(0)}
        <span aria-hidden="true" style={{ display: 'contents' }}>{row(1)}</span>
      </div>
    </div>
  )
}
