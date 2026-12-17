# M. Usama (Sam) · Portfolio

Vite + React. Dark iridescent theme, Three.js tech-planet hero, terminal / IDE / LLM-themed sections.

## Run

```bash
npm install
npm run dev       # local dev server
npm run build     # production build into dist/
npm run preview   # serve the built dist/ locally
```

Deploy on Vercel: import the repo, framework preset **Vite**, build command `npm run build`, output `dist`.

## Where things live

| Path | What it is |
| --- | --- |
| `src/data/profile.js` | **All copy**: contact, editor files (about.ts / projects.py / README.md), stats, projects + pipelines, career diffs, git commits, clients, skills, section list. Edit text here only. |
| `src/App.jsx` | Wires everything: ⌘K shortcut, shared state (hero mode, open project, palette), the `.fold` first screen. |
| `src/hooks.js` | `useActiveSection` (which section is on screen), `useCursorGlow` (card highlight), `scrollToId`. |
| `src/components/Nav.jsx` | Pinned header, ⌘K search pill, scroll-progress line. |
| `src/components/Hero.jsx` | "Balanced" hero: name, headline, focus toggle, then stats + client card + client strip on the left; tech planet with "available" tag and "Now" card on the right. |
| `src/components/ClientTicker.jsx` | Hero client card (cycles every 2.4s, links to the live site) and the scrolling client-name strip. |
| `src/components/Portrait.jsx` | Not used any more (the photo was removed from the hero). Safe to delete. |
| `src/components/CodeIntro.jsx` | VS Code window that types the three files in a loop. |
| `src/components/Stats.jsx` | Compact count-up stats. |
| `src/components/SectionHead.jsx` | File-tab section headers that type their name. |
| `src/components/About.jsx` | about.md section: the looping CodeIntro editor with its live preview pane. |
| `src/components/CodePreview.jsx` | Preview pane beside the code: profile card / project cards / rendered README, built in step with the typing. |
| `src/components/TechPlanet.jsx` | Three.js morphing planet (noise shader + atmosphere) with three flat orbits; tech-stack labels (with badges) ride the orbits. Drag or arrow keys to spin. |
| `src/components/Projects.jsx` | Case-study cards (stack on scroll) with screenshots from `public/projects/`, plus client-work grid from `public/clients/`. |
| `src/components/Career.jsx` | Loss curve + git diff, git branch graph, education cards. |
| `src/components/Skills.jsx` | Three-row skills marquee (pauses on hover). |
| `src/components/Contact.jsx` | `./hire` contact block + footer. |
| `src/components/CommandPalette.jsx` | ⌘K palette: jump to sections, open projects, copy email, download CV. |
| `src/components/Minimap.jsx` | VS Code minimap scroll indicator (desktop ≥1100px). |
| `src/components/StatusBar.jsx` | Bottom status bar: current section, Lahore time. |
| `src/styles.css` | All styles. Tokens at the top; responsive rules at the bottom. |
| `public/usama-cv.pdf` | CV served for the "Download CV" command. |
