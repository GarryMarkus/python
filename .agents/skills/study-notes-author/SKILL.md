---
name: study-notes-author
description: >-
  Workflow for building beginner-friendly, mobile-ready Next.js study pages for
  this GitHub Pages / garrymarkus.xyz site using local textbooks in resources/,
  verified in-depth YouTube lectures, matching SVG/book diagrams in
  public/images/, and runnable Python scripts. Use whenever the user gives daily
  study topics, asks to explain a concept, or wants a new Day page added.
---

# Study Notes Authoring Workflow

Turn the user's daily topics into self-contained, deeply explained Next.js study pages so this site is the single place they study concepts from.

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
4. Where a PDF page contains a clear diagram, memory model, or visual aid, crop the clean diagram rectangle from the PDF using `pymupdf` into `public/images/` (without book titles, headers, or page footers) and embed it via `<SectionFigure src="/images/..." />`.

## Step 2: Gather Verified In-Depth Video & Practice References

Run `search_web` to verify exact URLs (never guess URLs) for:
- **In-depth YouTube references** per major topic (e.g., CS50P lectures, Corey Schafer deep-dives, freeCodeCamp full courses, Andrej Karpathy / StatQuest / 3Blue1Brown / Hussein Nasser / MIT Missing Semester as appropriate).
- **Official documentation / articles** (Python Docs, MDN, GitHub Docs, etc.).
- **Hands-on practice areas** (CS50P problem sets, Exercism, Learn Git Branching, SQLBolt, etc.).

## Step 3: Create Diagram Assets in `public/images/`

For every new Day page, add clean concept diagrams or cropped book figures to `public/images/`:
- Prefer topic-matching textbook figures cropped cleanly onto crisp `#ffffff` frames (`public/images/ref-*.png`).
- For custom diagrams (when no book figure fits), create `fanout.sh`-palette `.svg` diagrams in `public/images/` (`#f7f7f8`, `#ffffff`, `#151617`, `#dedee2` borders, `'Consolas', 'Courier Prime', monospace`, **zero italics**).

## Step 4: Build the Next.js Day Component & Starter Scripts

1. Register the Day metadata in `src/data/curriculum.ts` (`DAYS` array):
   - Set `slug` (`day-XX-<slug>`), `dayNumber`, `dayCode`, `pillCode`, `track`, `pageTitle`, `shortNavLabel`, `hubTitle`, `hubSummary`, `keywords`, `latestTitle`, `scopeKey`, `metaChips`, `heroHeading`, `heroLead`, `outline`, `quizQuestions`, `checklistIds`, `checklistItems`, `recapBullets`, `cmdItems`, `pagerPrev`, `pagerNext`.
   - Update the previous Day's `pagerNext` entry and Track `roadmapSub` / `moduleMeta` count (`X Days Live` / `X DAYS LIVE`).
   - Update `HUB_CMD_ITEMS` in `src/data/curriculum.ts` so `Ctrl+K` jumps straight to the latest Day.
2. Create `src/content/days/dayXX.tsx` using reusable components from `src/components/`, register it in `src/content/days/index.ts`, and create `src/app/days/day-XX-<slug>/page.tsx` delegating to `getDayMetadata` and `renderDayPage` in `src/lib/dayPage.tsx`:
   - `<SectionFigure />`, `<CodeBlock />`, `<SleekDrawer />`, `<ResourceRowsList />`, `<CompactDeepenList />`.
   - Keep `LessonShell` (`src/components/LessonShell.tsx`) handling `<Topbar />`, left sidebar outline + live `<SidebarCheckpoint />`, mobile pill nav, `<QuizStepper />`, `<LessonChecklist />`, Quick Revision Summary drawer, bottom `<nav className="lesson-pager">`, footer, and `Ctrl+K` Command Palette automatically.
3. Create runnable starter scripts in `projects/day-XX/` and test them with `python`.
4. **Zero `<em>` or `<i>` tags** anywhere in TSX/CSS/SVG.

## Step 5: Verify Before Finishing

1. Run all new Python scripts in `projects/day-XX/` with sample input and verify clean output.
2. Run TypeScript & Next.js static export checks:
   ```powershell
   npm run typecheck
   npm run build
   ```
3. Verify zero italics across `src/` and `public/images/*.svg`:
   ```powershell
   $files = Get-ChildItem -Path src,public\images -Recurse -File -Include *.ts,*.tsx,*.css,*.svg
   Select-String -Path $files.FullName -Pattern '<em\b|<i\b|font-style\s*[:=]\s*["\x27]?italic' -CaseSensitive:$false
   ```
4. Confirm `resources/`, `node_modules/`, `.next/`, `out/`, and `*.tsbuildinfo` remain ignored by `.gitignore` (`git status` stays clean of them), then commit each logical change with a single-line lowercase English message (uppercase only for exact file/folder names, no conventional prefixes or multi-line footers).
