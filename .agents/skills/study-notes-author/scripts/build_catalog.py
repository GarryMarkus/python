"""
Build a markdown catalog of all PDF books inside ./resources/.
Outputs: .agents/skills/study-notes-author/references/book_catalog.md
"""

from pathlib import Path
import pymupdf


def main() -> None:
    repo_root = Path(__file__).resolve().parents[4]
    resources_dir = repo_root / "resources"
    out_path = repo_root / ".agents" / "skills" / "study-notes-author" / "references" / "book_catalog.md"
    out_path.parent.mkdir(parents=True, exist_ok=True)

    pdfs = sorted(resources_dir.rglob("*.pdf"))
    lines = [
        "# Local Books Catalog (`resources/`)",
        "",
        "Auto-generated index of local textbooks in `resources/`. Use `scripts/search_books.py` to pull exact page excerpts before authoring notes.",
        "",
    ]

    for pdf in pdfs:
        doc = pymupdf.open(pdf)
        toc = doc.get_toc()
        lines.append(f"## {pdf.name}")
        lines.append(f"- **Pages**: {len(doc)}")
        if toc:
            lines.append("- **Top-Level Chapters / Sections**:")
            for level, title, page in toc:
                if level <= 2:
                    indent = "  " if level == 1 else "    "
                    clean_title = " ".join(title.split())
                    lines.append(f"{indent}- p.{page}: {clean_title}")
        else:
            lines.append("- **TOC**: No embedded outline; use keyword search via `search_books.py`.")
        lines.append("")
        doc.close()

    out_path.write_text("\n".join(lines), encoding="utf-8")
    print(f"Wrote catalog for {len(pdfs)} books -> {out_path}")


if __name__ == "__main__":
    main()
