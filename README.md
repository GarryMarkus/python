# Python & AI/ML Study Hub

Structured, visual study notes and runnable Python coding labs published at [python.garrymarkus.xyz](https://python.garrymarkus.xyz).

Built with plain JavaScript, Next.js 16 (App Router, static export), and React 19 — no TypeScript.

## Tracks & Live Lessons

- **Track 01 · Python & Developer Foundations** (`LIVE` — 5 Days)
  - Day 01: Terminal, Git, `.venv` & String Basics
  - Day 02: Numbers (`int` vs `float`), Arithmetic, Casting & `round()`
  - Day 03: Custom Functions (`def`), `return` vs `print()` & Default Arguments
  - Day 04: Scope (LEGB), Docstrings (PEP 257), Type Hints & PEP 8
  - Day 05: Smart Greeter, Exact-Cent Split & Tip Calculator & Testing
- **Track 02 · Data Structures & Algorithms in Python** (`NEXT`)
- **Track 03 · SQL Performance & Data-Intensive Systems** (`QUEUED`)
- **Track 04 · AI Engineering & Foundation Models** (`QUEUED`)

## Features

- Static Next.js export (`output: "export"`, `trailingSlash: true`) deployed to GitHub Pages via `.github/workflows/deploy.yml`
- Compact visual lesson sidebar with numbered day switcher pills, scroll-spy timeline rail, and live progress strip
- Persistent checklist progress and quiz attempts stored in `localStorage` with cross-tab sync and in-memory fallback
- **Continue Learning** automatically resumes the first started unfinished lesson
- Native `<dialog>` `Ctrl+K` / `Cmd+K` command palette and in-page figure zoom lightbox
- Runnable Python solutions read directly from `projects/` at build time (`src/components/ProjectCode.jsx`)
- Auto-generated `/sitemap.xml` and `/llms.txt` derived from the curriculum registry
- Typography: **Bricolage Grotesque** (headings), **Atkinson Hyperlegible** (body), and **Fira Code** (code and UI badges), strictly upright with no italics
- Minimal monochrome `>_` logo and light/dark adaptive SVG favicon

## Project Structure

```text
projects/day-01..05/        Runnable Python starter scripts & Day 5 check suite
public/
  CNAME                     Custom domain (python.garrymarkus.xyz)
  .nojekyll                 Prevents Jekyll processing on GitHub Pages
  robots.txt                Crawler rules & sitemap link
  images/                   Concept SVGs, cropped reference figures & logo marks
src/
  app/
    page.jsx                Homepage hero and learning tracks grid
    layout.jsx              Fonts, metadata, backdrop & back-to-top button
    globals.css             Design tokens and responsive layout styles
    sitemap.js              Static sitemap generator
    llms.txt/route.js       Static lesson index generator
    tracks/[track]/page.jsx Static track roadmap pages
    days/[slug]/page.jsx    Dynamic static lesson route
  components/               UI primitives, navigation, quiz, checklist & lightbox
  content/days/             Lesson JSX content (day01.jsx..day05.jsx)
  data/                     Site config, tracks, curriculum builder & day metadata
  lib/                      Asset map, storage/progress, resume & search helpers
tests/curriculum.test.mjs   Integrity checks for routes, anchors, images & search
```

## Scripts

```bash
npm install      # install dependencies
npm run dev      # start local dev server
npm test         # run Node curriculum tests and projects/day-05/check_day05.py
npm run build    # export static site to out/
npm run check    # run tests + static export build (used by CI)
npm start        # preview out/ locally on http://127.0.0.1:3000
```

## Adding a New Day Lesson

1. Create `src/data/days/dayXX.js` with a unique `dayNumber`, `slug`, `track`, `keywords`, `outline`, `quizQuestions`, `checklistItems`, and `recapBullets`.
2. Import and append it to `lessons` in `src/data/curriculum.js`.
3. Create `src/content/days/dayXX.jsx` matching the section `id` values from the outline.
4. Put runnable starter scripts in `projects/day-XX/` and embed them with `<ProjectCode file="day-XX/script.py" />`.
5. Register any new figure dimensions in `src/lib/assets.js`.
6. Run `npm run check` before pushing to `main`.

## Deployment

Pushes to `main` trigger `.github/workflows/deploy.yml`, which runs `npm run check` on Node 22 and publishes `./out` to GitHub Pages.

- **DNS (GoDaddy):** `CNAME` record with Name `python` pointing to `garrymarkus.github.io`
- **GitHub Pages:** Source set to GitHub Actions, Custom domain set to `python.garrymarkus.xyz`, HTTPS enforced

Local study PDFs inside `resources/` and build artifacts (`node_modules/`, `.next/`, `out/`, `*.tsbuildinfo`) are excluded via `.gitignore`.
