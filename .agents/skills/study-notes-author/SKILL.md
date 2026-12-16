---
name: study-notes-author
description: >-
  Workflow for building beginner-friendly, mobile-ready HTML study pages for this
  GitHub Pages site using the local textbooks in resources/, verified in-depth
  YouTube lectures, matching fanout.sh SVG diagrams, and runnable Python scripts.
  Use whenever the user gives daily study topics, asks to explain a concept, or
  wants a new Day page added to the website.
---

# Study Notes Authoring Workflow

Turn the user's daily topics into self-contained, deeply explained web pages so this site is the single place they study concepts from.

## Step 1: Consult Local Books in `resources/`

1. Read [references/book_catalog.md](./references/book_catalog.md) to identify which textbooks in `resources/` cover the requested topics:
   - **Python core & internals**: *Fluent Python (2nd Ed.)*
   - **Data structures, Big O, algorithms, caching, Bloom filters**: *A Common-Sense Guide to Data Structures and Algorithms in Python (Vol 1 & Vol 2)*
   - **SQL, indexing, query plans**: *SQL Performance Explained*
   - **System design, storage, replication, partitioning, streams**: *Designing Data-Intensive Applications*
   - **LLMs, RAG, agents, prompting, evals, fine-tuning, inference**: *AI Engineering (Chip Huyen)*
2. Search and read exact pages from the relevant PDFs before writing notes:
   ```powershell
   python .agents/skills/study-notes-author/scripts/search_books.py "keyword1" "keyword2" --max-hits 5
   python .agents/skills/study-notes-author/scripts/search_books.py --book "Book Name" --pages 45-50
   ```
3. Distill the book concepts into **simple, beginner-friendly English**, and turn useful exercises, code examples, and quiz questions from the books directly into lesson sections and practice tasks—**without** mentioning the book titles, authors, chapters, or page numbers in the visible course content.
4. Where a PDF page contains a clear diagram, memory model, or visual aid, crop/screenshot the clean diagram rectangle from the PDF using `pymupdf` into `assets/images/` (without book titles, headers, or page footers) and embed it alongside your SVGs.

## Step 2: Gather Verified In-Depth Video & Practice References

Run `search_web` to verify exact URLs (never guess URLs) for:
- **In-depth YouTube references** per major topic (e.g., CS50P lectures, Corey Schafer deep-dives, freeCodeCamp full courses, Andrej Karpathy / StatQuest / 3Blue1Brown / Hussein Nasser / MIT Missing Semester as appropriate).
- **Official documentation / articles** (Python Docs, MDN, GitHub Docs, etc.).
- **Hands-on practice areas** (CS50P problem sets, Exercism, Learn Git Branching, SQLBolt, etc.).

## Step 3: Create Matching `fanout.sh`-Style SVG Assets

For every new Day page, create crisp `.svg` assets in `assets/images/`:
- One folder cover illustration (`assets/images/track-dayXX-folder.svg`) for `index.html`.
- At least 2–3 concept diagrams (`assets/images/*.svg`) visualizing how the topic works.
- **Asset rules**:
  - Match `fanout.sh` palette (`#f7f7f8`, `#ffffff`, `#151617`, `#dedee2` borders, `#1062fe` / `#0f9d58` / `#e8822a` / `#6e56cf` / `#e4402c` accents).
  - Font family: `'Consolas', 'Courier Prime', monospace` (or `'Courier Prime', 'Consolas', monospace`).
  - **Zero italics** (`font-style="italic"` is forbidden).

## Step 4: Build the Day HTML Page & Starter Scripts

1. Create `days/day-XX-<slug>.html` using the sleek structure of `days/day-02-numbers-arithmetic-rounding.html`:
   - Proper `<meta name="theme-color" content="#fafaf9" />`, `<title>Day X: Topic — Python &amp; AI/ML Study Notes</title>`, `logo-mark.svg` + `logo-mark.png` icons, inline adaptive `<svg class="brand-logo">` (`//`) in `.brand`, `Courier Prime` (400, 700) + `JetBrains Mono` (400, 500, 600, 700) fonts, `assets/css/style.css`, and `assets/js/main.js`.
   - Include `.site-pixel-backdrop` (`.panorama-clouds`, `.panorama-far`, `.panorama-near` continuous window-wide 1-bit pixel horizon) right inside `<body>`, and `.pixel-ico` section icons (`pixel-icon-lab.svg`, `pixel-icon-spark.svg`) on Labs & Quiz.
   - `#back-to-top` button and `256px` left sidebar (`DAY XX // OUTLINE`, live `CHECKPOINT` with `data-cp-scope="dayX"`, collapsible `side-track-details`) + mobile pill nav.
   - Clean, uncrowded learning flow (do NOT dump a huge source table at the top of the page!):
     - Start directly with Concept `01` so the learner enters the material without feeling overwhelmed
     - Write clear, beginner-friendly explanations right inside each section—integrating mental models, concrete examples, and clean PDF screenshots from the reference books directly into the prose (without naming books, chapters, or page numbers on the page)
     - Place 1–4 topic-specific video, article/docs, and practice links directly at the bottom of THAT topic section (using `.res-compact-list`)
     - Hands-on Labs (`.lab-card`) that clearly state the problem, inputs, rules, and expected example output FIRST, with the reference code hidden inside a collapsed `Reveal Reference Solution` drawer (`SOLUTION`) below!
     - 1-at-a-time `.quiz-stepper` (with dot indicators & live score) + persistent checklist + collapsible `Quick Revision Summary` bullet recap drawer
   - `Cmd+K` / `Ctrl+K` Command Palette modal + monoline SVG icons (`.ico`).
   - **Zero `<em>` or `<i>` tags** anywhere in HTML.
2. Create runnable starter scripts in `projects/day-XX/` and test them with `python`.

## Step 5: Wire Up Hub (`index.html`), Sidebar & Navigation

**Important Navigation Rule:** NEVER add individual `Day 01`, `Day 02`, ... links into `.topbar-nav`. Keep `.topbar-nav` fixed to high-level items (`Tracks`, `Curriculum`, `Latest`, `GitHub` on `index.html`; `Curriculum`, `Labs`, `Quiz`, `GitHub` on Day pages) so the navbar never clutters as the course grows.

1. Add the new Day's 5 checklist IDs to `scopeChecklists` in `assets/js/main.js`.
2. Update `index.html`:
   - Update the Latest Lesson title/links inside `.checkpoint-widget`, hero `Continue Day XX ->` CTA, and `.footer-status` to highlight the latest Day.
   - Add a new `.lesson-row` inside the matching Track's `<details class="module-panel">` in `#curriculum` (and update `X DAYS LIVE` count).
   - Update the `Ctrl+K` Command Palette items.
3. On the new Day page (and previous Day pages in the same Track):
   - Keep the collapsible `<details class="side-track-details">` in the left sidebar updated with the Track's Days.
   - Update the bottom `.lesson-pager` (`<- Previous` | `All Tracks` | `Next ->`).

## Step 6: Verify Before Finishing

1. Run all new Python scripts in `projects/day-XX/` with sample input and verify clean output.
2. Verify zero italics across `.html`, `.css`, and `.svg` files:
   ```powershell
   $files = Get-ChildItem -Recurse -File -Include *.html,*.css,*.svg
   Select-String -Path $files.FullName -Pattern '<em\b|<i\b|italic' -CaseSensitive:$false
   ```
3. Confirm `resources/` remains ignored by `.gitignore` (`git status` should not show `resources/` as untracked/staged), then commit each logical change with a single-line lowercase English message (uppercase only for exact file/folder names, no conventional prefixes or multi-line footers).
