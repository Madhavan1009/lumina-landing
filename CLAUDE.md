# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

This repo hosts two static front-ends built with Vite + React 18 + TypeScript + Tailwind CSS 3 (no backend or data fetching):

- **Lumina** — the original single-page marketing/landing site for a fictional AI note-taking app.
- **Nebula AI Console** — a premium, dark-mode glassmorphism dashboard for a fictional AI SaaS product, added under `src/dashboard/`.

Routing is handled by `react-router-dom` in [src/main.tsx](src/main.tsx): `/` renders the Lumina landing ([src/App.tsx](src/App.tsx)) and `/dashboard` renders the Nebula console ([src/dashboard/Dashboard.tsx](src/dashboard/Dashboard.tsx)). `public/_redirects` provides the Netlify SPA fallback so deep links like `/dashboard` don't 404 on refresh.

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

### Nebula AI Console (`src/dashboard/`)

`Dashboard.tsx` composes the shell (`Sidebar`, `Topbar`) plus stacked sections from `sections/` (Hero → StatsCards → KnowledgeBase → Agents → Analytics → ActivityTimeline + QuickActions → DashFooter). All realistic sample content lives in `data.ts`. Reusable primitives are in `components/` (`GlassCard`, `AnimatedNumber`, `TrendBadge`, `SectionHeader`, `DashboardSkeleton`) and hand-rolled animated SVG charts in `components/charts/` (`AreaChart`, `LineChart`, `BarChart`, `PerformanceBars`, `Sparkline`). Icons are inline SVGs in `dashboard/icons.tsx` — the **no-icon-library** constraint applies here too. Animation uses **framer-motion** (`whileInView` + shared variants in `components/motion.ts`). The console is dark-only: `Dashboard.tsx` forces the `dark` class on mount and restores it on unmount. Design tokens (`.glass`, `.brand-text`, `.brand-fill`, `.brand-animate`, `.skeleton`) live in [src/index.css](src/index.css); dashboard keyframes (`gradient-pan`, `blob-drift`, `shimmer`, `ping-slow`) are in [tailwind.config.js](tailwind.config.js).

### Lumina landing (`src/App.tsx`)

The entire page is a flat composition of section components. [src/App.tsx](src/App.tsx) imports each section and renders them in visual order (Navbar → Hero → LogoCloud → Features → HowItWorks → Pricing → Testimonials → FAQ → CTA → Footer). To reorder or add a section, edit this one file. Each section lives in its own file under `src/components/` and owns its own content data as a module-level array/const — there is no shared content or config layer, so copy edits happen inside the relevant section component.

State is local and minimal: only Navbar (mobile menu + scroll state), Pricing (monthly/yearly toggle), and FAQ (open accordion index) use `useState`. Everything else is presentational.

### Icons — hard constraint

**All icons are hand-written inline SVGs in [src/components/Icons.tsx](src/components/Icons.tsx). Do not add an icon library** (no lucide, heroicons, react-icons, etc.). When a new icon is needed, add a new component to `Icons.tsx` following the existing pattern: components share the `base()` helper for default `viewBox`/stroke props and accept `SVGProps<SVGSVGElement>` so callers pass `className` (typically `h-_ w-_` + a text color). Feature/step components receive icons as `ComponentType<SVGProps<SVGSVGElement>>` values inside their data arrays.

### Styling conventions

Tailwind utility classes only — no CSS modules or styled-components. Two things are centralized in [src/index.css](src/index.css) and should be reused rather than re-derived inline:

- **Gradient helpers** (`@layer utilities`): `gradient-text` (indigo→purple→fuchsia clipped text) and `gradient-accent` (the indigo→purple button/fill gradient). The brand accent is indigo-to-purple throughout.
- **Custom animations** defined in [tailwind.config.js](tailwind.config.js): `animate-fade-up`, `animate-float`, `animate-pulse-glow`. Section entrances use `animate-fade-up`.

The site supports **light and dark themes** via Tailwind's class strategy (`darkMode: 'class'` in [tailwind.config.js](tailwind.config.js)). **Light is the base and dark is the `dark:` variant** — e.g. a heading is `text-slate-900 dark:text-white`, a surface is `bg-white dark:bg-white/[0.03]`. When adding markup, always supply both: pick the light color as the base utility and add the existing dark value as a `dark:` variant. The indigo→purple accent (`gradient-text`, `gradient-accent`) is identical in both themes. One deliberate exception: the Hero app-mockup card stays dark in both themes (it reads as a product screenshot), so its inner classes have no `dark:` variants.

Theme state is owned by [src/hooks/useTheme.ts](src/hooks/useTheme.ts) (toggles the `dark` class on `<html>`, persists to `localStorage['lumina-theme']`). Navbar is the only consumer/toggler. A small inline script in [index.html](index.html) applies the saved-or-system theme before paint to avoid a flash — keep it in sync if the storage key or class name changes.

**Gotcha:** changing `darkMode` (or other `tailwind.config.js` fields) requires **restarting the dev server** — Tailwind reads its config at startup and HMR alone will silently keep the old strategy (dark styles then leak in via `prefers-color-scheme`).

Responsive layout uses Tailwind's default breakpoints, mobile-first. The Navbar switches between desktop links and an animated hamburger menu at the `md` breakpoint.

## Notes

- `demo-prompts.html` at the repo root is an unrelated standalone file, not part of the Vite app.
- `.claude/launch.json` configures the dev-server preview integration (port 5173).
