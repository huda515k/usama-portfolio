import SectionHead from './SectionHead.jsx'
import CodeIntro from './CodeIntro.jsx'

/*
  About = the looping VS Code window (about.ts → projects.py → README.md).
  It used to live in the hero; the hero now shows Usama's portrait instead.
  CodeIntro pauses itself whenever it's off-screen, so it only "types" while
  this section is actually being looked at.
*/
export default function About() {
  return (
    <section className="section reveal about" id="about">
      <SectionHead file="about.md" icon="# " iconClass="c-teal" title="Hello," serif="I'm Sam." />
      <CodeIntro preview />
    </section>
  )
}
