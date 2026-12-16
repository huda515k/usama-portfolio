import { useEffect, useRef, useState } from 'react'

/*
  Section header styled as an editor tab (e.g. "career.log") above the title.
  The file name types itself out the first time the header scrolls into view.
*/
export default function SectionHead({ file, icon = '', title, serif, iconClass = 'c-teal' }) {
  const ref = useRef(null)
  const [n, setN] = useState(0)

  useEffect(() => {
    let id
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      io.disconnect()
      id = setInterval(() => setN((v) => { if (v >= file.length) { clearInterval(id); return v } return v + 1 }), 55)
    }, { threshold: 0.6 })
    if (ref.current) io.observe(ref.current)
    return () => { io.disconnect(); clearInterval(id) }
  }, [file])

  return (
    <div className="section-head" ref={ref}>
      <div className="file-tab">
        <span className={iconClass} aria-hidden="true">{icon}</span>
        <span aria-label={file}>{file.slice(0, n)}</span>
        {n < file.length && <span className="tab-caret" aria-hidden="true" />}
        <span className="file-tab-x" aria-hidden="true">×</span>
      </div>
      {title && (
        <h2 className="section-title">
          {title} <span className="serif">{serif}</span>
        </h2>
      )}
    </div>
  )
}
