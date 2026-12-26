<div align="center">

<img src="public/images/logo-mark.svg" alt="python study hub logo" width="56" height="56" />

# Python & AI/ML Study Hub

Structured, visual study notes, reference diagrams, and runnable Python coding labs built day by day.

[![Live Site](https://img.shields.io/badge/live-python.garrymarkus.xyz-047857?style=flat-square&logo=googlechrome&logoColor=white)](https://python.garrymarkus.xyz)
[![Deploy](https://github.com/GarryMarkus/python/actions/workflows/deploy.yml/badge.svg)](https://github.com/GarryMarkus/python/actions/workflows/deploy.yml)
[![Next.js](https://img.shields.io/badge/Next.js-16-090a0d?style=flat-square&logo=next.js&logoColor=white)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-1d4ed8?style=flat-square&logo=react&logoColor=white)](https://react.dev/)
[![JavaScript](https://img.shields.io/badge/JavaScript-no_TypeScript-090a0d?style=flat-square&logo=javascript&logoColor=F7DF1E)](jsconfig.json)
[![Python](https://img.shields.io/badge/Python-3.9+-1d4ed8?style=flat-square&logo=python&logoColor=white)](projects/)

[**Open Study Hub**](https://python.garrymarkus.xyz) · [**Track 01 Roadmap**](https://python.garrymarkus.xyz/tracks/python/) · [**Sitemap**](https://python.garrymarkus.xyz/sitemap.xml) · [**llms.txt**](https://python.garrymarkus.xyz/llms.txt)

</div>

---

## Learning Tracks

<table>
  <tr>
    <td width="50%" align="center">
      <a href="https://python.garrymarkus.xyz/tracks/python/">
        <img src="public/images/ref-track-01-python-memory.webp" alt="Track 01 Python memory layout" width="100%" />
      </a>
      <br />
      <strong>01 · Python &amp; Developer Foundations</strong>
      <br />
      <img src="https://img.shields.io/badge/ACTIVE-5_Days-047857?style=flat-square" alt="ACTIVE 5 Days" />
    </td>
    <td width="50%" align="center">
      <a href="https://python.garrymarkus.xyz/tracks/dsa/">
        <img src="public/images/ref-track-02-big-o.webp" alt="Track 02 Big O complexity graph" width="100%" />
      </a>
      <br />
      <strong>02 · Data Structures &amp; Algorithms</strong>
      <br />
      <img src="https://img.shields.io/badge/NEXT-4_Phases-1d4ed8?style=flat-square" alt="NEXT 4 Phases" />
    </td>
  </tr>
  <tr>
    <td width="50%" align="center">
      <a href="https://python.garrymarkus.xyz/tracks/systems/">
        <img src="public/images/ref-track-03-replication.webp" alt="Track 03 leader follower replication" width="100%" />
      </a>
      <br />
      <strong>03 · SQL &amp; Data-Intensive Systems</strong>
      <br />
      <img src="https://img.shields.io/badge/QUEUED-4_Phases-525866?style=flat-square" alt="QUEUED 4 Phases" />
    </td>
    <td width="50%" align="center">
      <a href="https://python.garrymarkus.xyz/tracks/ai/">
        <img src="public/images/ref-track-04-ai-stack.webp" alt="Track 04 AI engineering stack" width="100%" />
      </a>
      <br />
      <strong>04 · AI Engineering &amp; Foundation Models</strong>
      <br />
      <img src="https://img.shields.io/badge/QUEUED-4_Phases-525866?style=flat-square" alt="QUEUED 4 Phases" />
    </td>
  </tr>
</table>

---

## Inside the Live Lessons (Track 01)

| Day | Lesson | Practice Scripts | Visual Highlights |
| --- | --- | --- | --- |
| **01** | [Terminal, Git, `.venv` & String Basics](https://python.garrymarkus.xyz/days/day-01-terminal-git-python-basics/) | `bio_formatter.py`, `greeting_generator.py` | Shell prompt, Git flow, `.venv` isolation, variable labels, Unicode sandwich |
| **02** | [Numbers (`int` vs `float`), Arithmetic, Casting & `round()`](https://python.garrymarkus.xyz/days/day-02-numbers-arithmetic-rounding/) | `calculator.py`, `split_tip_calculator.py` | Type casting, aliasing/identity, `divmod`, operator dunder table, price formatting |
| **03** | [Custom Functions (`def`), `return` vs `print()` & Defaults](https://python.garrymarkus.xyz/days/day-03-functions-return-defaults/) | `unit_currency_converter.py`, `geometry_helper.py` | Factorial + `help()` screen, first-class aliases, `return` vs `print()` |
| **04** | [Scope (LEGB), Docstrings, Type Hints & PEP 8](https://python.garrymarkus.xyz/days/day-04-scope-docstrings-typing-pep8/) | Refactored `unit_currency_converter.py`, `geometry_helper.py` | Closure scope, `UnboundLocalError`, mypy report, typed default spacing |
| **05** | [Smart Greeter, Exact-Cent Split & Testing](https://python.garrymarkus.xyz/days/day-05-smart-greeter-split-tip-calculator/) | `smart_greeter.py`, `split_tip_calculator.py`, `check_day05.py` | Exact cent split, `try/except ValueError`, plural edge cases, zero-case test |

<table>
  <tr>
    <td width="33%" align="center">
      <img src="public/images/ref-variables-labels-not-boxes.png" alt="Variables are labels, not boxes" width="100%" />
      <br /><sub>Day 01 · Variables as labels</sub>
    </td>
    <td width="33%" align="center">
      <img src="public/images/ref-operator-special-methods.png" alt="Operator special methods table" width="100%" />
      <br /><sub>Day 02 · Operator dunder table</sub>
    </td>
    <td width="33%" align="center">
      <img src="public/images/python-split-cents.svg" alt="Exact cent splitting diagram" width="100%" />
      <br /><sub>Day 05 · Exact 3-way cent split</sub>
    </td>
  </tr>
</table>

---

## How the Site Works

```mermaid
flowchart LR
  A["src/data/days/dayXX.js"] --> C["src/data/curriculum.js"]
  B["src/data/tracks.js"] --> C
  C --> D["src/app/days/[slug]/page.jsx"]
  C --> E["src/app/tracks/[track]/page.jsx"]
  C --> F["sitemap.xml & llms.txt"]
  G["src/content/days/dayXX.jsx"] --> D
  H["projects/day-XX/*.py"] -->|"ProjectCode.jsx"| D
  I["public/images/*"] -->|"FigureLightbox.jsx"| D
  D --> J["next build -> out/"]
  E --> J
  F --> J
  J --> K["GitHub Pages (python.garrymarkus.xyz)"]
```

### Key Design & UX Choices

- **Compact visual sidebar:** numbered day switcher pills (`01`–`05`), scroll-spy timeline rail, and a slim segmented progress strip synced via `localStorage`
- **Distraction-free navigation:** native `<dialog>` `Ctrl+K` / `Cmd+K` command palette, in-page figure zoom lightbox, and icon-coded single-line reference chips
- **Smart resume:** **Continue Learning** picks your first started unfinished lesson automatically
- **Single source of truth:** solution drawers read runnable `.py` files directly from `projects/` at build time — zero copy-pasted drift
- **Typography:** **Bricolage Grotesque** (headings), **Atkinson Hyperlegible** (body), **Fira Code** (code & badges with ligatures), strictly upright with zero italics

---

## Local Development & Verification

```bash
npm install      # install dependencies
npm run dev      # start local dev server
npm test         # run curriculum tests + projects/day-05/check_day05.py
npm run build    # export static bundle to out/
npm run check    # run tests + static export build (same command as CI)
npm start        # preview out/ locally at http://127.0.0.1:3000
```

### CI & Deployment Flow

```mermaid
flowchart LR
  P["git push main"] --> CI["GitHub Actions (Node 22)"]
  CI --> T["npm run check (tests + next build)"]
  T --> O["Upload ./out artifact"]
  O --> GP["Deploy to GitHub Pages"]
  GP --> D["python.garrymarkus.xyz (GoDaddy CNAME)"]
```

- **DNS (GoDaddy):** `CNAME` record with Name `python` → `garrymarkus.github.io`
- **GitHub Pages:** Source = GitHub Actions, Custom domain = `python.garrymarkus.xyz`, HTTPS enforced

---

## Project Structure

```text
projects/day-01..05/        Runnable Python starter scripts & Day 5 check suite
public/
  CNAME                     Custom domain (python.garrymarkus.xyz)
  .nojekyll                 Prevents Jekyll processing on GitHub Pages
  robots.txt                Crawler rules & sitemap link
  images/                   Diagrams, cropped reference figures & logo marks
src/
  app/
    page.jsx                Homepage hero and learning tracks grid
    layout.jsx              Fonts, metadata, backdrop & back-to-top button
    globals.css             Design tokens and responsive layout styles
    sitemap.js              Static sitemap generator
    llms.txt/route.js       Static lesson index generator
    tracks/[track]/page.jsx Static track roadmap pages
    days/[slug]/page.jsx    Dynamic static lesson route
  components/               Sidebar, lightbox, palette, quiz, checklist & cards
  content/days/             Lesson JSX content (day01.jsx..day05.jsx)
  data/                     Site config, tracks, curriculum builder & day metadata
  lib/                      Asset dimensions, storage/progress, resume & search
tests/curriculum.test.mjs   Integrity checks for routes, anchors, images & search
```

---

## Adding a New Day Lesson

1. Create `src/data/days/dayXX.js` with a unique `dayNumber`, `slug`, `track`, `keywords`, `outline`, `quizQuestions`, `checklistItems`, and `recapBullets`.
2. Import and append it to `lessons` in `src/data/curriculum.js`.
3. Create `src/content/days/dayXX.jsx` with section `id` attributes matching `outline`.
4. Place runnable starter scripts in `projects/day-XX/` and embed them via `<ProjectCode file="day-XX/script.py" />`.
5. Register new image dimensions in `src/lib/assets.js`.
6. Run `npm run check` before committing and pushing to `main`.

> **Note:** Local study PDFs inside `resources/` and build artifacts (`node_modules/`, `.next/`, `out/`, `*.tsbuildinfo`) are excluded via `.gitignore`.
