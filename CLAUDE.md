# CLAUDE.md

Personal portfolio — a single scrolling landing page — deployed to GitHub Pages at
https://megas-mdn.github.io/my-portfolio/

## Stack

- React 19 + TypeScript (strict), built with Vite
- No router: one page, sections reached by anchor links (`#projects`, `#about`, `#contact`)
- Icons: `react-icons`
- Styling: plain CSS files co-located with each component (`Component.tsx` + `Component.css`), globals in `src/index.css`
- Tests: Vitest + Testing Library (jsdom)
- Lint: ESLint flat config (`eslint.config.js`) with typescript-eslint, react-hooks, react-refresh

## Commands

```bash
npm run dev        # dev server
npm run build      # tsc -b (typecheck) + vite build -> dist/
npm run preview    # serve dist/ locally (use /my-portfolio/ path)
npm run lint
npm test           # vitest run
npm run typecheck
```

Before considering a change done, run `npm run lint && npm test && npm run build`.

## Structure

```
index.html                 # Vite entry HTML (root, not public/)
public/                    # static files copied as-is (favicons, manifest, .nojekyll)
src/
  main.tsx                 # createRoot
  App.tsx                  # page layout: NavBar, sections (Hero, Projects, About, Contact), Footer, BackToTop
  sections.ts              # section ids + nav labels (single source for NavBar and App)
  components/
    Section.tsx            # <section id> wrapper with h2 title + subtitle (aria-labelledby)
    BackToTop.tsx          # floating button, shown after 400px of scroll; scrolls up and moves focus to #top
    NavBar.tsx             # anchor nav, active-section highlight, accessible hamburger menu
    ...                    # content components + co-located CSS
  hooks/
    useActiveSection.ts    # IntersectionObserver: which section is in the middle of the viewport
    useLegacyHashRedirect.ts  # old multi-page URLs (/#/projects) -> /#projects
  data/projects.json       # source of truth for the Projects section
  data/projects.ts         # typed export of projects.json
  types/portfolio.ts       # Project type
  assets/                  # images imported by components (hashed by Vite)
  test/setup.ts            # jest-dom matchers + jsdom scroll stubs
```

## Adding a section

1. Add `{ id, label }` to `src/sections.ts` (adds the nav link).
2. Render `<Section id=... title=... subtitle=...>` in `App.tsx` in the same order.

## Data

Projects are static: edit `src/data/projects.json` (no API, no fetching).
Each entry: `{ title, text, imgsrc, view, source }` — see `Project` in `src/types/portfolio.ts`.
Order in the file is the display order. `title` must be unique (used as the React key; a test enforces it).
`projects.ts` uses `satisfies Project[]`, so a malformed entry fails `npm run build`.

## Conventions

- Function components with typed props (`interface XProps`), default export per component file.
- Use `import type` for type-only imports (`verbatimModuleSyntax` is on).
- No `import React` needed (automatic JSX runtime).
- Internal links are anchors (`<a href="#contact">`); external links use `target="_blank" rel="noreferrer"`.
- Accessibility: one `h1` (hero); sections use `h2`, cards `h3`. Icon-only links/buttons need `aria-label` and `aria-hidden` on the icon. Decorative images get `alt=""`. Respect `prefers-reduced-motion` for animations (smooth scroll is CSS-only, in `index.css`).
- Assets used in code: import them from `src/assets`. Files referenced by URL from `index.html` go in `public/`.

## Deploy

Automatic via GitHub Actions (`.github/workflows/deploy.yml`):
push to `main` → lint, test, build → publish `dist/` to GitHub Pages.
Pull requests run the same checks without deploying.

- `base: "/my-portfolio/"` in `vite.config.ts` must match the repository name.
- Repo setting required once: **Settings → Pages → Source = GitHub Actions**.
- There is no manual `npm run deploy` / `gh-pages` branch anymore.
