# Python & AI/ML Study Hub — Workspace Rules

Whenever the user asks to create study notes, add a new Day page, explain a concept, or map a new topic for this website:

1. **Always Use the `study-notes-author` Skill**:
   - Read `.agents/skills/study-notes-author/SKILL.md` and `.agents/skills/study-notes-author/references/book_catalog.md`.
   - Query the textbooks inside `resources/` using `python .agents/skills/study-notes-author/scripts/search_books.py` before writing explanations.
   - Treat the local books purely as behind-the-scenes reference material: **do NOT mention book titles, authors, chapters, or page numbers in the website content**. Instead, weave their explanations, code examples, practice tasks/questions, and clean cropped diagram screenshots from the PDFs directly into the lesson.
2. **Make This Website the Complete Study Destination**:
   - Write clear, concise, beginner-friendly explanations right on the HTML page—synthesizing the user's scheduled topics, direct concepts/examples/exercises from the `resources/` books, and clean PDF diagram screenshots where helpful.
   - Include verified **in-depth YouTube video references** (full lectures/deep-dive playlists so the user can study each topic completely in depth), official documentation links, and hands-on practice exercises/projects.
3. **Strict Design & Typography Rules**:
   - Follow the **`fanout.sh`** design language (`assets/css/style.css`: `#f7f7f8` / `#111213` surfaces, hairline borders, tactile cards, `Ctrl+K` Command Palette, sidebar outline + live checkpoint meter, wavy dividers).
   - Use **Consolas + Courier Prime** typography across HTML, CSS, and SVG diagrams.
   - **Strictly NO italics anywhere** (`font-style: normal !important`, no `<em>` or `<i>` tags, no italic SVG text).
   - Create matching `fanout.sh`-style `.svg` diagrams in `assets/images/` for core concepts.
4. **Git & GitHub Pages Safety & Strict Commit Rules**:
   - Keep `resources/` in `.gitignore` so local books/PDFs are never committed or pushed to GitHub.
   - Keep all links relative so GitHub Pages serves every page and asset cleanly.
   - Commit after every major or minor change (do not batch multiple unrelated changes into one commit).
   - Every commit message must be a single line in strictly lowercase English, preserving uppercase letters only for exact file names or folder names (e.g. `update README.md`).
   - Do not add multi-line descriptions, footers, or conventional commit prefixes unless explicitly instructed.
