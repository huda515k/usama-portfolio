import { useEffect, useMemo, useRef, useState } from 'react'
import { profile, projects, sections } from '../data/profile.js'
import { scrollToId } from '../hooks.js'

/*
  VS Code style command palette.
  - Opens with ⌘K / Ctrl+K anywhere (listener lives in App.jsx), or the header pill.
  - Type to filter, ↑/↓ to move, Enter to run, Esc or a click outside to close.
  - Commands are plain objects { icon, label, hint, run }, so adding one is one line.
*/
export default function CommandPalette({ open, onClose, setMode, toast }) {
  const [q, setQ] = useState('')
  const [sel, setSel] = useState(0)
  const inputRef = useRef(null)
  const listRef = useRef(null)

  const commands = useMemo(() => [
    ...sections.filter((s) => s.id !== 'top').map((s) => ({
      icon: '›', label: `Go to: ${s.label}`, hint: s.file, run: () => scrollToId(s.id),
    })),
    ...projects.map((p, i) => ({
      icon: '◆', label: `Open: ${p.name}`, hint: p.tag, run: () => scrollToId(`project-${i}`),
    })),
    { icon: '⧉', label: 'Copy email', hint: profile.email, run: () => {
      navigator.clipboard?.writeText(profile.email).then(() => toast('Email copied to clipboard'), () => toast(profile.email))
    } },
    { icon: '✉', label: 'Send an email', hint: 'opens your mail app + copies the address', run: () => {
      navigator.clipboard?.writeText(profile.email).then(() => toast('Email copied to clipboard'), () => {})
      window.location.href = `mailto:${profile.email}`
    } },
    { icon: '☎', label: 'Book a call', hint: 'Google Calendar', run: () => window.open(profile.bookCall, '_blank', 'noopener') },
    { icon: '◉', label: 'Message on WhatsApp', hint: profile.phone, run: () => window.open(profile.whatsapp, '_blank', 'noopener') },
    { icon: '↓', label: 'Download CV', hint: 'PDF', run: () => window.open(profile.cv, '_blank', 'noopener') },
    { icon: '◐', label: 'Switch focus: AI / ML', hint: 'hero', run: () => { setMode('ai'); scrollToId('top') } },
    { icon: '◑', label: 'Switch focus: Full-Stack', hint: 'hero', run: () => { setMode('fs'); scrollToId('top') } },
  ], [setMode, toast])

  const hits = commands.filter((c) => (c.label + ' ' + c.hint).toLowerCase().includes(q.trim().toLowerCase()))

  useEffect(() => {
    if (open) {
      setQ('')
      setSel(0)
      setTimeout(() => inputRef.current?.focus(), 0)
    }
  }, [open])

  useEffect(() => { setSel(0) }, [q])

  // keep the highlighted row scrolled into view
  useEffect(() => {
    listRef.current?.querySelector('.is-sel')?.scrollIntoView({ block: 'nearest' })
  }, [sel])

  if (!open) return null

  const run = (c) => { onClose(); c.run() }
  const onKey = (e) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); setSel((s) => Math.min(s + 1, hits.length - 1)) }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setSel((s) => Math.max(s - 1, 0)) }
    else if (e.key === 'Enter' && hits[sel]) { e.preventDefault(); run(hits[sel]) }
    else if (e.key === 'Escape') { e.preventDefault(); onClose() }
  }

  return (
    <div className="palette-backdrop" onMouseDown={onClose}>
      <div className="palette" role="dialog" aria-modal="true" aria-label="Command palette" onMouseDown={(e) => e.stopPropagation()}>
        <div className="palette-input">
          <span className="c-lav" aria-hidden="true">&gt;</span>
          <input
            ref={inputRef}
            value={q}
            onChange={(e) => setQ(e.target.value)}
            onKeyDown={onKey}
            placeholder="Type a command or section..."
            aria-label="Command"
            aria-controls="palette-list"
          />
          <kbd>esc</kbd>
        </div>
        <div className="palette-list" id="palette-list" role="listbox" ref={listRef}>
          {hits.map((c, i) => (
            <button
              key={c.label}
              type="button"
              role="option"
              aria-selected={i === sel}
              className={`palette-row ${i === sel ? 'is-sel' : ''}`}
              onMouseEnter={() => setSel(i)}
              onClick={() => run(c)}
            >
              <span className="palette-icon">{c.icon}</span>
              <span className="palette-label">{c.label}</span>
              <span className="palette-hint">{c.hint}</span>
            </button>
          ))}
          {hits.length === 0 && <div className="palette-empty">No matching commands</div>}
        </div>
        <div className="palette-foot"><span>↑↓ navigate</span><span>↵ run</span><span>esc close</span><span className="palette-foot-right">⌘K anywhere</span></div>
      </div>
    </div>
  )
}
