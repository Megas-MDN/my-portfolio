# CLAUDE.md

Personal portfolio — a single scrolling landing page styled as a dark notebook with a scroll-driven dotted career map — deployed to GitHub Pages at
https://megas-mdn.github.io/my-portfolio/

## Stack

- React 19 + TypeScript (strict), built with Vite
- One scrolling page; sections reached by anchor links. No router.
- **Background map:** three.js WebGL scene (`src/scene/`), lazy-loaded after first paint, fixed behind the page
- **Motion:** GSAP (+ ScrollTrigger) for camera tweens, reveals and counters; Lenis for smooth scrolling
- **i18n:** EN + PT, own tiny context (`src/i18n/`), no library
- Fonts self-hosted via `@fontsource`: Newsreader (serif text), IBM Plex Mono (labels/numbers), Caveat + Architects Daughter (handwritten notes)
- Icons: `react-icons` (`lu` = Lucide, `fa` for brand logos)
- Tests: Vitest + Testing Library (jsdom, run as a reduced-motion user). Lint: ESLint flat config.

## Design language

"Dark graphite notebook": paper `#17181A`, faint ruled lines, rulers and dimension marks, mono labels,
the original portfolio **gold `#F8D90F`** as main accent and a **red pen `#FF6B7A`** for handwritten notes.
All colors/fonts are CSS variables in `src/styles/tokens.css`; use them, don't hardcode.
Text over the map must stay readable: `main` has a dark `--text-halo` text-shadow and panels use `--paper-glass`.

## Commands

```bash
npm run dev        # dev server
npm run build      # tsc -b (typecheck) + vite build -> dist/
npm run preview    # serve dist/ locally (use /my-portfolio/ path)
npm run lint
npm test           # vitest run
npm run typecheck
node scripts/generate-map-points.mjs   # regenerate src/assets/map/americas-points.bin (~1 min)
```

Before considering a change done, run `npm run lint && npm test && npm run build`.

## Structure

```
src/
  main.tsx                 # fonts, global CSS, <I18nProvider><App/>
  App.tsx                  # page: MapBackground, Header, SideRail, sections, Footer, BackToTop
  sections.ts              # section ids/order (nav, side rail, numbering "02 · EXPERIENCE")
  styles/tokens.css        # colors, fonts, layout variables
  index.css                # globals: paper ruling, buttons, .mono/.hand helpers
  i18n/                    # en.ts (source of truth, exports Dictionary), pt.ts, provider, useI18n()
  data/                    # content: experience.ts, profile.ts (metrics, skills, education, contact),
                           #   places.ts (city coords), projects.json (+ projects.ts typed export)
  components/              # one component + CSS per section; Notes.tsx = squiggle/arrow/dimension
  scene/
    MapBackground.tsx      # React side: loads the scene, feeds it the active [data-scene] and labels
    MapScene.ts            # three.js: dots, beacon (Cabo Frio), arcs, markers, DOM labels
    keyframes.ts           # camera/map state per scene name — tune framing here
    shaders.ts, projection.ts
  motion/                  # smoothScroll (Lenis + scrollToTarget), useReveal, prefersReducedMotion
  hooks/                   # useActiveSection (IntersectionObserver at viewport middle), legacy hash redirect
scripts/generate-map-points.mjs   # Natural Earth land -> dotted Americas binary
public/cv/                 # downloadable CV (English PDF, used for both languages)
```

## How the map works

- Any element with `data-scene="<name>"` drives the map when it crosses the middle of the viewport.
  Names: `home`, `impact`, `experience`, `exp-<job id>`, `skills`, `projects`, `about`, `contact`.
- `keyframes.ts` maps each name to a `SceneState` (camera target/distance/tilt/azimuth, horizontal
  `shift`, map alpha, highlight, beam, per-arc progress `p<i>` and alpha `a<i>`); GSAP tweens between them.
- Arcs leave **Cabo Frio (home)** and land on each job's city, in `experience.ts` order (chronological).
- Reduced motion: no smooth scroll, no reveals, map renders static frames only on change.
- No WebGL: CSS dot-pattern fallback. The canvas and labels are `aria-hidden`; all content is real HTML.
- Vite HMR does not update the running three.js scene: reload the page after editing `src/scene/*`.

## Content

- UI strings: `src/i18n/en.ts` + `pt.ts` (a test enforces identical shape).
- Data with translations uses `Localized<T>` = `{ en, pt }`; read it with `l(value)` from `useI18n()`.
- Projects: `src/data/projects.json` (`featured: true` = big "exhibit" card; others go to the list).
- Adding a job: add it to `experience.ts` (chronological) with a `place` from `places.ts`;
  the map arc, scene and label are derived automatically.

## Conventions

- Function components, default export per file, co-located CSS using the tokens.
- `import type` for type-only imports (`verbatimModuleSyntax`).
- In-page links: plain `<a href="#id">` — App routes them through `scrollToTarget` (smooth scroll + focus).
- External links: `target="_blank" rel="noreferrer"` plus the sr-only "(opens in a new tab)" text.
- Accessibility: one `h1` (hero), sections `h2` labelled by their title, cards `h3`. Icon-only controls
  need `aria-label`; decorative SVG/notes get `aria-hidden`. Keep contrast against `--paper`.

## Deploy

Automatic via GitHub Actions (`.github/workflows/deploy.yml`):
push to `main` → lint, test, build → publish `dist/` to GitHub Pages.
Pull requests run the same checks without deploying.

- `base: "/my-portfolio/"` in `vite.config.ts` must match the repository name.
- Repo setting required once: **Settings → Pages → Source = GitHub Actions**.
- There is no manual `npm run deploy` / `gh-pages` branch anymore.
