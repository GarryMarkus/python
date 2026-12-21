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

Apply these rules to every module, lesson, exercise and content revision.

1. Search the local PDFs first. Prefer a clean screenshot of the exact diagram, worked example or terminal session that teaches the point. Inspect the rendered page and crop with PyMuPDF into `public/images/ref-*.png`. Exclude headers, credits, page numbers, unrelated text and cut-off labels. Keep the original material faithful.
2. Match in both directions. Read the image closely, including variable names, arrows, units, values and outputs. In the adjacent text, walk through those details and give the learner a prediction or small check. If the image teaches something else, find a better one. Avoid adding unrelated material just to justify an image.
3. When the books have no suitable visual, draw an original, subject-specific notebook illustration. Use expressive ink contours, hand-drawn arrows, purposeful sketches and restrained colored-pencil marks on white. Keep code and labels straight, legible and in Consolas, Courier Prime or JetBrains Mono. Avoid generic generated art, stock icons and repeated card diagrams. If generating an image, require this same hand-drawn style and check every label.
4. Use `SectionFigure` with descriptive alt text and a concise caption. Register dimensions. Check the image at phone and desktop sizes, verify examples by running them, and check numbering and the lesson figure count. Preserve a larger view for dense diagrams.

## Step 4: Build the Next.js Day Component & Starter Scripts

1. Copy a lesson metadata file in `src/data/days/` to `dayXX.js`. Set a unique day number, slug and track. Include search keywords, outline with section anchors, quiz, checklist items with stable unique IDs and recap. Import the file in `src/data/curriculum.js` and append it to `lessons` in publication order. Update upcoming topics in `src/data/tracks.js` as needed.
2. Default-export the lesson from `src/content/days/dayXX.jsx`. Match the two-digit number and the section IDs to its data file. Use `SectionFigure`, `CodeBlock`, `SleekDrawer`, `ResourceRowsList` and `CompactDeepenList`. Register new image dimensions in `src/lib/assets.js`. For runnable solutions, put `<ProjectCode file="day-XX/example.py" />` inside a drawer. The shared route generates the page, navigation, track counts, search, sitemap and lesson index from the registered data.
3. Create runnable starter scripts in `projects/day-XX/` and test them with `python`.
4. Create a matching printable LaTeX chapter booklet in `latex/chapters/<track>/<slug>/<slug>.tex` using `python_booklet.sty` (`latex/templates/python_booklet.sty`, mirroring the `chess` book style: minimal cover showing only title + `Garry Markus`, `---` separators instead of `//`, zero italics), embedding the lesson's figures, runnable scripts (`\pyfile`), quiz + answer key, checklist, recap, and the last-page online module link (`\modulefooterlink`). Do **not** collect references at the end of the PDF—place each reference directly inside its respective section using `\refbtn[Action]{Category}{Title}{Source text}{URL}` so it renders a clickable button with visible source attribution. Compile both color and grayscale versions with `python latex/tools/compile_chapters.py <slug>`, which generates `<slug>.pdf`, `<slug>_grayscale.tex`, and `<slug>_grayscale.pdf`. `scripts/prepare-pdfs.mjs` copies all compiled PDFs into `public/module-pdfs/` automatically during `predev`/`prebuild` so both the Day page and `/booklets/` (Chapter Index) stay synced.
5. **Zero `<em>` or `<i>` tags** anywhere in JSX/CSS/SVG (and no italics in LaTeX booklets).

## Step 5: Verify Before Finishing

1. Run all new Python scripts in `projects/day-XX/` with sample input and verify clean output.
2. Run Next.js static export check:
   ```powershell
   npm run build
   ```
3. Verify zero italics across `src/` and `public/images/*.svg`:
   ```powershell
   $files = Get-ChildItem -Path src,public\images -Recurse -File -Include *.js,*.jsx,*.css,*.svg
   Select-String -Path $files.FullName -Pattern '<em\b|<i\b|font-style\s*[:=]\s*["\x27]?italic' -CaseSensitive:$false
   ```
4. Confirm `resources/`, `node_modules/`, `.next/`, `out/`, and `*.tsbuildinfo` remain ignored by `.gitignore` (`git status` stays clean of them), then commit each logical change with a single-line lowercase English message (uppercase only for exact file/folder names, no conventional prefixes or multi-line footers).
