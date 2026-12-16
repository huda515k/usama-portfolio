import { useEffect, useState } from 'react'
import { profile, sections } from '../data/profile.js'

/*
  VS Code status bar pinned to the bottom of the window.
  Shows the current section as an open "file", Sam's local time in Lahore
  (useful for clients in other time zones) and a shortcut to the palette.
*/
function lahoreTime() {
  return new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: profile.timeZone }).format(new Date())
}

export default function StatusBar({ active, onOpenPalette }) {
  const [time, setTime] = useState(lahoreTime)
  useEffect(() => {
    const id = setInterval(() => setTime(lahoreTime()), 20000)
    return () => clearInterval(id)
  }, [])

  const idx = Math.max(0, sections.findIndex((s) => s.id === active))
  const section = sections[idx]

  return (
    <footer className="statusbar">
      <span className="sb-branch">⎇ main</span>
      <span className="sb-hide-sm">✓ 0 problems</span>
      <span className="sb-live"><span className="sb-dot" />available for projects</span>
      <span className="sb-right sb-file" key={section.file}>{String(idx + 1).padStart(2, '0')} · {section.file}</span>
      <span className="sb-hide-sm">Lahore {time} PKT</span>
      <button type="button" className="sb-hide-sm sb-cmd" onClick={onOpenPalette}>⌘K</button>
    </footer>
  )
}
