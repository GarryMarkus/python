"""
Search local PDF textbooks in ./resources/ for topic keywords or read specific page ranges.

Examples:
  python .agents/skills/study-notes-author/scripts/search_books.py "list comprehension" "slicing"
  python .agents/skills/study-notes-author/scripts/search_books.py --book "Fluent Python" --pages 15-22
"""

import argparse
from pathlib import Path
import pymupdf


def search_keyword(resources_dir: Path, queries: list[str], book_filter: str | None, max_hits: int) -> None:
    pdfs = sorted(resources_dir.rglob("*.pdf"))
    if book_filter:
        pdfs = [p for p in pdfs if book_filter.lower() in p.name.lower()]

    for pdf in pdfs:
        doc = pymupdf.open(pdf)
        hits = []
        for idx in range(len(doc)):
            text = doc[idx].get_text("text")
            lower = text.lower()
            matched = [q for q in queries if q.lower() in lower]
            if matched:
                # Extract a short snippet around the first match
                pos = lower.find(matched[0].lower())
                start = max(0, pos - 140)
                end = min(len(text), pos + 320)
                snippet = " ".join(text[start:end].split())
                hits.append((idx + 1, matched, snippet))
                if len(hits) >= max_hits:
                    break
        doc.close()

        if hits:
            print(f"\n=== {pdf.name} ===")
            for page_num, matched, snippet in hits:
                print(f"  [p.{page_num}] matched={matched}: {snippet}")


def read_pages(resources_dir: Path, book_filter: str, page_range: str) -> None:
    pdfs = [p for p in sorted(resources_dir.rglob("*.pdf")) if book_filter.lower() in p.name.lower()]
    if not pdfs:
        print(f"No PDF matching '{book_filter}' in {resources_dir}")
        return

    if "-" in page_range:
        start_p, end_p = [int(x) for x in page_range.split("-", 1)]
    else:
        start_p = end_p = int(page_range)

    doc = pymupdf.open(pdfs[0])
    print(f"=== {pdfs[0].name} (pages {start_p}-{end_p} of {len(doc)}) ===")
    for p in range(max(1, start_p), min(len(doc), end_p) + 1):
        print(f"\n--- Page {p} ---")
        print(doc[p - 1].get_text("text").strip())
    doc.close()


def main() -> None:
    parser = argparse.ArgumentParser(description="Search or read local PDF books in resources/")
    parser.add_argument("queries", nargs="*", help="Keywords to search across books")
    parser.add_argument("--book", help="Filter by partial book filename")
    parser.add_argument("--pages", help="Read specific page or range (e.g. 20 or 20-25)")
    parser.add_argument("--max-hits", type=int, default=5, help="Max page hits per book")
    args = parser.parse_args()

    repo_root = Path(__file__).resolve().parents[4]
    resources_dir = repo_root / "resources"

    if args.pages:
        if not args.book:
            raise SystemExit("--pages requires --book")
        read_pages(resources_dir, args.book, args.pages)
    elif args.queries:
        search_keyword(resources_dir, args.queries, args.book, args.max_hits)
    else:
        parser.print_help()


if __name__ == "__main__":
    main()
