import { profile } from '../data/profile.js'

/*
  Every "email Sam" button on the site goes through this.

  Why: a mailto: link only works if the visitor has a mail app set up. On many
  laptops (webmail users) clicking it does nothing at all, which looks broken.
  So on click we ALSO copy the address to the clipboard and show a toast
  ("Email copied"). Either the mail app opens, or they can paste the address.

  The toast lives in App.jsx; we reach it with a window event ('sam:toast')
  so this component doesn't need props passed down through every section.
*/
export function emailHref(subject) {
  return `mailto:${profile.email}${subject ? `?subject=${encodeURIComponent(subject)}` : ''}`
}

export default function EmailLink({ subject, className, children, ...rest }) {
  const onClick = () => {
    const say = (msg) => window.dispatchEvent(new CustomEvent('sam:toast', { detail: msg }))
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(profile.email).then(
        () => say(`Email copied: ${profile.email}`),
        () => say(profile.email)
      )
    } else {
      say(profile.email)
    }
    // no preventDefault: the mailto still opens the mail app if there is one
  }
  return (
    <a href={emailHref(subject)} className={className} onClick={onClick} {...rest}>
      {children}
    </a>
  )
}

/* A plain button that copies the address. Always works, even with no mail app. */
export function CopyEmail({ className }) {
  const onClick = () => {
    const say = (msg) => window.dispatchEvent(new CustomEvent('sam:toast', { detail: msg }))
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(profile.email).then(() => say(`Email copied: ${profile.email}`), () => say(profile.email))
    } else {
      say(profile.email)
    }
  }
  return <button type="button" className={className} onClick={onClick}>Copy email</button>
}
