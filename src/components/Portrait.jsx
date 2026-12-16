import { useRef } from 'react'
import { profile } from '../data/profile.js'

/*
  Usama's portrait for the hero.

  Layers, back to front:
  1. .portrait-glow  soft violet/teal light behind the card (blurred, breathing)
  2. .portrait-ring  a conic gradient that spins behind the photo; only a 2px
                     rim of it shows around the edge, so the border looks alive
  3. .portrait-frame the photo itself, with a dark gradient at the bottom so the
                     name card reads clearly and the photo blends into the theme
  4. two small cards: "available for projects" (top) and name + role (bottom)

  Safari note: the card used to have transform-style: preserve-3d. With that on,
  Safari sorts the layers by depth itself, and because the ring and the photo
  sat at the same depth it drew the spinning gradient ON TOP of the photo.
  Now there's no preserve-3d, and plain z-index keeps the photo above the ring.

  On desktop the card tilts a few degrees toward the cursor. That's done by
  writing CSS variables (--rx, --ry) directly, so React never re-renders on
  mouse move.
*/
export default function Portrait() {
  const ref = useRef(null)

  const onMove = (e) => {
    const el = ref.current
    if (!el) return
    const r = el.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width - 0.5   // -0.5 … 0.5
    const y = (e.clientY - r.top) / r.height - 0.5
    el.style.setProperty('--ry', `${x * 8}deg`)
    el.style.setProperty('--rx', `${-y * 8}deg`)
  }
  const onLeave = () => {
    ref.current?.style.setProperty('--rx', '0deg')
    ref.current?.style.setProperty('--ry', '0deg')
  }

  return (
    <div className="portrait" ref={ref} onPointerMove={onMove} onPointerLeave={onLeave}>
      <div className="portrait-glow" aria-hidden="true" />
      <div className="portrait-card">
        <div className="portrait-ring" aria-hidden="true" />
        <div className="portrait-frame">
          <img src="/usama.webp" alt={`${profile.name} (${profile.nickname})`} width="720" height="720" />
          <div className="portrait-shade" aria-hidden="true" />
        </div>

        <div className="portrait-pill">
          <span className="sb-dot" />available for projects
        </div>

        <div className="portrait-id">
          <div className="portrait-name">{profile.name} <span>({profile.nickname})</span></div>
          <div className="portrait-role">{profile.title}</div>
        </div>
      </div>
    </div>
  )
}
