# Python & AI/ML Study Hub — Workspace Rules

Whenever the user asks to create study notes, add a new Day page, explain a concept, or map a new topic for this Next.js website:

1. **Always Use the `study-notes-author` Skill**:
   - Read `.agents/skills/study-notes-author/SKILL.md`, `.agents/skills/study-notes-author/references/book_catalog.md`, and `resources/catalog.md`.
   - Consult **all relevant resources inside `resources/`** before writing explanations — not only the PDFs in `resources/books/`, but also every matching course pack in `resources/courses/` (lecture notes, slides, Markdown prose, code snippets, problem sets, and exercises). Use `python .agents/skills/study-notes-author/scripts/search_books.py` (it recursively searches all PDFs in `resources/`) plus direct reads of Markdown/Python files in `resources/courses/`.
   - Treat the local library purely as behind-the-scenes reference material: **do NOT mention book titles, course titles, authors, chapters, page numbers, or `resources/` paths in visible website or PDF content**. Instead, weave their explanations, worked examples, edge cases, practice tasks/questions, and clean cropped diagram screenshots from the PDFs directly into the lesson.
2. **Make This Website the Complete Study Destination**:
   - Write clear, concise, beginner-friendly explanations inside the React lesson component (`src/content/days/dayXX.jsx` or `src/content/dsa/dsaXX.jsx`) and its metadata file (`src/data/...`)—synthesizing the user's scheduled topics, direct concepts/examples/exercises from **all matching `resources/` books and courses**, and clean PDF diagram screenshots where helpful.
   - Include verified **in-depth YouTube video references** (full lectures/deep-dive playlists so the user can study each topic completely in depth), official documentation links, and hands-on practice exercises/projects.
3. **Strict Design & Typography Rules (Unified Bookish Monograph)**:
   - Follow the **Unified Bookish Monograph** theme defined in `src/app/editorial.css` (loaded after `src/app/globals.css` across `/`, `/tracks/[track]/`, `/booklets/`, `/days/[slug]/`, and `/not-found`): clean white background (`#fafaf9`) with the unfiltered animated pixel panorama backdrop, floating translucent white folio (`rgba(255, 255, 255, 0.88)`), ink (`#1c1917`), deep cobalt (`#1e3a8a`), forest (`#065f46`), warm wash hovers (`rgba(138, 118, 88, 0.072)`–`0.095`), warm espresso archival code blocks (`#1c1917`), and the serif pilcrow (`¶`) logo (`BrandMark` / `public/images/logo-mark.svg`).
   - Use **EB Garamond** (display & headings) + **Literata** (body & UI) + **Courier Prime** (strictly for code, commands, and key hints). Inline code inside headings must inherit the display serif font with no background box or border.
   - **Minimal unified navbar (`SiteHeader.jsx` + `EditorialTopbar.jsx`)**: solid opaque running header with NO search bar, auto-hiding on scroll down and restoring on scroll up.
   - **Open editorial layout rules**: NO italics anywhere (`font-style: normal !important`, no `<em>` or `<i>` tags, no italic SVG text); NO em dashes (`—`) in visible text (use colons, commas, pipes, or parentheses); NO inline code boxes/borders; NO nested boxes inside the center folio; NO left accent borders on callouts/cards; NO inline SVG icons inside headings.
   - Keep raw source diagrams in `public/images/` and register any lesson figure in `THEMED_LESSON_FILES` inside `src/data/plates.js` with a matching warm-paper-themed version in `public/images/plates/lessons/` (`getThemedLessonImage(src)` serves it automatically via `SectionFigure`). Use `public/images/plates/plate-*.png` for the 4 track showcase plates.
4. **Next.js Static Export, Git & Strict Commit Rules**:
   - Keep `resources/`, `node_modules/`, `.next/`, `out/`, and `*.tsbuildinfo` in `.gitignore` so local PDFs and build artifacts are never committed or pushed to GitHub.
   - Use `output: "export"` in `next.config.mjs` so `npm run build` outputs a clean static bundle to `out/` (deployed by `.github/workflows/deploy.yml`).
   - Run `npm run build` before finishing content changes.
   - Keep a matching LaTeX chapter booklet in `latex/chapters/<track>/<slug>/<slug>.tex` using `python_booklet.sty` (minimal cover with title + `Garry Markus` only, `---` separators instead of `//`, zero italics, inline `\refbtn[Action]{Category}{Title}{Source text}{URL}` reference buttons inside their respective sections instead of an end-of-PDF reference list, and the last-page `\modulefooterlink`). Compile both color (`.pdf`) and grayscale (`_grayscale.pdf`) via `python latex/tools/compile_chapters.py <slug>` so both the Day page and `/booklets/` Chapter Index stay synced (`scripts/prepare-pdfs.mjs` runs automatically on `predev`/`prebuild`).
   - Commit after every major or minor change (do not batch multiple unrelated changes into one commit).
   - Every commit message must be a single line in strictly lowercase English, preserving uppercase letters only for exact file names or folder names (e.g. `update README.md`, `refactor src/Components/Navbar.tsx`).
   - Do not add multi-line descriptions, footers, or conventional commit prefixes unless explicitly instructed.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
