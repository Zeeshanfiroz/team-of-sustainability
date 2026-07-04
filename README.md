# Team of Sustainability — VSSUT Burla

Website for Team of Sustainability, the student-run sustainability club of
VSSUT Burla. React + Tailwind CSS + GSAP, with a single Three.js hero visual.
No backend, login, or admin in this version — see "Connecting a backend
later" below for how that's meant to plug in.

## Stack

- React 19 + Vite
- Tailwind CSS v4 (CSS-first theme, see `src/index.css`)
- GSAP + ScrollTrigger for scroll reveals and the stat counters
- Three.js for one hero visual only (`src/components/three/HeroScene.jsx`)
- lucide-react for icons
- react-router-dom v7 for routing (Home / Events / Projects / Achievements / Team / Gallery)

## Running locally

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # production build to dist/
npm run preview   # serve the production build locally
npm run lint       # oxlint
```

## Project structure

```
src/
  data/          Every piece of site copy. Edit these files first.
  services/      dataProvider.js — the only place pages read content from.
  hooks/         useDataFetch (loading/data/error), usePageTitle.
  lib/           gsapConfig.js (single plugin-registration point), visualTone.js.
  components/
    layout/      Navbar, Footer, Layout
    ui/          Button, Badge, SectionHeading, Avatar, PlaceholderImage,
                 Reveal (scroll animation wrapper), Skeleton
    three/       HeroScene — the one Three.js visual on the site
    home/        Section components used only on the homepage
    events/ projects/ achievements/ team/ gallery/
                 One card/section component per content type
  pages/         One file per route, matches the six required sections
```

## Editing content

Everything in `src/data/*.js` is sample data, clearly marked as such in each
file. Start with `src/data/siteConfig.js` (club name, tagline, mission,
stats, contact, social links), then `events.js`, `projects.js`,
`achievements.js`, `team.js`, `gallery.js`. Each file is a plain array/object
of plain JS — no build step needed to edit content, just save and the dev
server hot-reloads.

Photos: there are no real photos in this version (nothing was hotlinked from
the web to avoid shipping unlicensed images). Every event/project/gallery
item currently renders a generated gradient placeholder tile via
`PlaceholderImage`. To use a real photo, swap that component for a real
`<img src="..." />` once photography exists — the simplest path is adding an
`image` field to the relevant object in `src/data/*.js` and branching on it
inside `PlaceholderImage`.

## Connecting a backend later

Pages never import `src/data/*.js` directly — they call functions like
`getEvents()` from `src/services/dataProvider.js`, via the `useDataFetch`
hook. Right now those functions just resolve with the bundled static data.

To switch to a real Node API:

1. Set `VITE_API_BASE_URL` (see `.env.example`) to the API's base URL —
   locally in a `.env` file, or as a Vercel project environment variable.
2. That's it. `dataProvider.js` detects the env var and starts calling
   `fetch(`${VITE_API_BASE_URL}/events`)` etc. instead of returning local
   data. No page or component needs to change.

The expected endpoints are `/config`, `/events`, `/projects`,
`/achievements`, `/team`, `/gallery`, each returning JSON shaped like the
corresponding array/object in `src/data/`.

## Deploying to Vercel

Push this repo to GitHub and import it in Vercel as a Vite project (auto-
detected), or run `vercel` from this directory with the Vercel CLI.
`vercel.json` is already set up to rewrite all paths to `index.html`, which
client-side routes (like `/events`) need on static hosting — verified
locally against the production build via `vite preview` before shipping.

## Design direction

Palette is grounded in fieldwork/logbook material rather than a generic
"eco-tech" look: a forest-green base (`#15311F`), warm paper-cream card
surfaces (`#F4EEDD`), and three functional accents — moss (primary),
terracotta (status/category "stamps"), mustard (highlights). Type is a
three-tier system: Fraunces (display, used sparingly), Inter (body),
IBM Plex Mono (dates, stats, tags — anything "measured"). All tokens live in
`src/index.css` under `@theme`.

## Known limitations / next steps

- No real photography yet (see "Editing content" above).
- No contact/signup form — the "Join the team" CTA is a `mailto:` link by
  design, since there's no backend in this version to receive a form
  submission; wire it to a real endpoint or embedded form once one exists.
- No automated tests.
- No CMS — content is plain JS files, which is intentional for v1 but a
  natural next step once a backend exists (see above).
- Visual QA in this build was done via production build success, lint,
  route-serving checks, and manual review of responsive/overlap risk areas
  (see project handoff notes) rather than actual browser screenshots — this
  sandbox has no working headless browser. Worth a real pass in a browser
  (desktop + mobile widths) before publishing.
