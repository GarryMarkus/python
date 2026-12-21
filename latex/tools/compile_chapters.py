"""Compile LaTeX chapter booklets in latex/chapters/ to clean PDFs."""

from __future__ import annotations

import os
import shutil
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
TEMPLATES = ROOT / "latex" / "templates"
CHAPTERS = ROOT / "latex" / "chapters"
AUX_EXTS = (".aux", ".log", ".toc", ".out", ".fls", ".fdb_latexmk", ".synctex.gz", ".listing")


def find_tex_files(filters: list[str]) -> list[Path]:
    all_tex = sorted(CHAPTERS.rglob("*.tex"))
    if not filters or "--all" in filters:
        return all_tex
    lowered = [f.lower() for f in filters]
    return [p for p in all_tex if any(f in p.as_posix().lower() for f in lowered)]


def compile_one(tex_path: Path) -> None:
    if not shutil.which("pdflatex"):
        raise RuntimeError("pdflatex not found on PATH. Install TeX Live or MiKTeX.")

    env = os.environ.copy()
    existing = env.get("TEXINPUTS", "")
    sep = ";" if os.name == "nt" else ":"
    env["TEXINPUTS"] = f"{TEMPLATES}{sep}{existing}"

    cmd = [
        "pdflatex",
        "-interaction=nonstopmode",
        "-halt-on-error",
        tex_path.name,
    ]
    for pass_num in (1, 2):
        res = subprocess.run(
            cmd,
            cwd=tex_path.parent,
            env=env,
            capture_output=True,
            text=True,
            encoding="utf-8",
            errors="replace",
        )
        if res.returncode != 0:
            tail = "\n".join(res.stdout.splitlines()[-40:])
            raise RuntimeError(
                f"pdflatex pass {pass_num} failed for {tex_path.name}:\n{tail}"
            )

    pdf_path = tex_path.with_suffix(".pdf")
    size_kb = pdf_path.stat().st_size / 1024
    pages = "?"
    if shutil.which("pdfinfo"):
        info = subprocess.run(
            ["pdfinfo", str(pdf_path)],
            capture_output=True,
            text=True,
            errors="replace",
        )
        for line in info.stdout.splitlines():
            if line.startswith("Pages:"):
                pages = line.split(":", 1)[1].strip()
                break

    for ext in AUX_EXTS:
        aux = tex_path.with_suffix(ext)
        if aux.exists():
            aux.unlink()

    print(f"OK {pdf_path.relative_to(ROOT)} ({pages} pages, {size_kb:.1f} KB)")


def main(argv: list[str]) -> int:
    targets = find_tex_files(argv)
    if not targets:
        print("No matching chapter .tex files found.", file=sys.stderr)
        return 1
    for tex_path in targets:
        compile_one(tex_path)
    return 0


if __name__ == "__main__":
    raise SystemExit(main(sys.argv[1:]))
