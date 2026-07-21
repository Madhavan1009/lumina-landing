# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Lumina is a single-page marketing/landing site for a fictional AI note-taking app, built with Vite + React 18 + TypeScript + Tailwind CSS 3. It is a static site — no backend, router, or data fetching.

## Commands

```bash
npm run dev       # Start Vite dev server (http://localhost:5173)
npm run build     # Type-check (tsc -b) then produce production bundle in dist/
npm run preview   # Serve the built dist/ locally to verify a production build
```

There is **no test runner and no linter configured**. Type-checking is the only automated check, and it runs as the first half of `npm run build` (`tsc -b`). To type-check without bundling, run `npx tsc -b`. `tsconfig.json` enables `strict`, `noUnusedLocals`, and `noUnusedParameters`, so unused imports/vars fail the build.

## Deployment

The repo is linked to the Netlify site **lumina-landing-130** (link state lives in the git-ignored `.netlify/` folder). Deploy the already-built output with:

```bash
npm run build
netlify deploy --prod --dir=dist
```

Live URL: https://lumina-landing-130.netlify.app

## Architecture

The entire page is a flat composition of section components. [src/App.tsx](src/App.tsx) imports each section and renders them in visual order (Navbar → Hero → LogoCloud → Features → HowItWorks → Pricing → Testimonials → FAQ → CTA → Footer). To reorder or add a section, edit this one file. Each section lives in its own file under `src/components/` and owns its own content data as a module-level array/const — there is no shared content or config layer, so copy edits happen inside the relevant section component.

State is local and minimal: only Navbar (mobile menu + scroll state), Pricing (monthly/yearly toggle), and FAQ (open accordion index) use `useState`. Everything else is presentational.

### Icons — hard constraint

**All icons are hand-written inline SVGs in [src/components/Icons.tsx](src/components/Icons.tsx). Do not add an icon library** (no lucide, heroicons, react-icons, etc.). When a new icon is needed, add a new component to `Icons.tsx` following the existing pattern: components share the `base()` helper for default `viewBox`/stroke props and accept `SVGProps<SVGSVGElement>` so callers pass `className` (typically `h-_ w-_` + a text color). Feature/step components receive icons as `ComponentType<SVGProps<SVGSVGElement>>` values inside their data arrays.

### Styling conventions

Tailwind utility classes only — no CSS modules or styled-components. Two things are centralized in [src/index.css](src/index.css) and should be reused rather than re-derived inline:

- **Gradient helpers** (`@layer utilities`): `gradient-text` (indigo→purple→fuchsia clipped text) and `gradient-accent` (the indigo→purple button/fill gradient). The brand accent is indigo-to-purple throughout.
- **Custom animations** defined in [tailwind.config.js](tailwind.config.js): `animate-fade-up`, `animate-float`, `animate-pulse-glow`. Section entrances use `animate-fade-up`.

The site is **dark-theme only** — the dark palette is hardcoded (base background `#0a0a0f` set on `body` in `index.css`), not implemented via Tailwind's `dark:` variant. `<html class="dark">` is present but the design does not branch on it; there is no light theme.

Responsive layout uses Tailwind's default breakpoints, mobile-first. The Navbar switches between desktop links and an animated hamburger menu at the `md` breakpoint.

## Notes

- `demo-prompts.html` at the repo root is an unrelated standalone file, not part of the Vite app.
- `.claude/launch.json` configures the dev-server preview integration (port 5173).
