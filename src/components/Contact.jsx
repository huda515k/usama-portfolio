import SectionHead from './SectionHead.jsx'
import { profile } from '../data/profile.js'
import EmailLink from './EmailLink.jsx'

export default function Contact() {
  return (
    <section className="section reveal" id="contact">
      <SectionHead file="contact.sh" icon="$ " iconClass="c-teal" />
      <div className="contact glow">
        <div className="mono contact-cmd">
          <span className="c-teal">you@anywhere</span><span className="c-muted">:~$</span> ./hire --engineer sam --project "your idea"
        </div>
        <div className="mono c-muted contact-resolve">→ resolving... connected to {profile.location}</div>

        <h2 className="contact-title">Got a project? <span className="serif">Let's ship it.</span></h2>
        <p className="contact-sub">Turn your idea into a working product, from MVP to full-scale platform.</p>

        <div className="contact-grid mono">
          <EmailLink><span className="c-pink">EMAIL</span>{profile.email}</EmailLink>
          <a href={profile.whatsapp} target="_blank" rel="noopener noreferrer"><span className="c-pink">WHATSAPP</span>{profile.phone}</a>
          <div><span className="c-pink">OFFICE</span>{profile.office}</div>
        </div>

        <div className="btn-row">
          <EmailLink className="btn btn-light" subject="Project inquiry">Send a message</EmailLink>
          <a className="btn btn-ghost" href={profile.bookCall} target="_blank" rel="noopener noreferrer">Book a call ↗</a>
          <a className="btn btn-ghost" href={profile.whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp ↗</a>
        </div>
      </div>

      <footer className="footer">
        <span>© {new Date().getFullYear()} {profile.name} ({profile.nickname})</span>
        <span className="mono">exit 0</span>
      </footer>
    </section>
  )
}
