"""Compile LaTeX chapter booklets (color + grayscale) in latex/chapters/ to PDFs."""

from __future__ import annotations

import os
import re
import shutil
import subprocess
import sys
from pathlib import Path

from PIL import Image, ImageOps

ROOT = Path(__file__).resolve().parents[2]
TEMPLATES = ROOT / "latex" / "templates"
CHAPTERS = ROOT / "latex" / "chapters"
ASSETS_COLOR = ROOT / "latex" / "assets"
ASSETS_GRAY = ROOT / "latex" / "assets_grayscale"
PUBLIC_IMAGES = ROOT / "public" / "images"
AUX_EXTS = (".aux", ".log", ".toc", ".out", ".fls", ".fdb_latexmk", ".synctex.gz", ".listing")


def build_grayscale_assets() -> None:
    """Convert all color PNG figures used by booklets to crisp grayscale copies."""
    ASSETS_GRAY.mkdir(parents=True, exist_ok=True)
    sources: list[Path] = []
    if ASSETS_COLOR.exists():
        sources.extend(sorted(ASSETS_COLOR.glob("*.png")))
    if PUBLIC_IMAGES.exists():
        sources.extend(sorted(PUBLIC_IMAGES.glob("ref-*.png")))

    for src in sources:
        dst = ASSETS_GRAY / src.name
        if dst.exists() and dst.stat().st_mtime >= src.stat().st_mtime:
            continue
        with Image.open(src) as img:
            if img.mode in ("RGBA", "LA") or (img.mode == "P" and "transparency" in img.info):
                rgba = img.convert("RGBA")
                bg = Image.new("RGBA", rgba.size, (255, 255, 255, 255))
                bg.alpha_composite(rgba)
                gray = bg.convert("L")
            else:
                gray = img.convert("L")
            # Gentle autocontrast for crisp B&W printing
            gray = ImageOps.autocontrast(gray, cutoff=0.3)
            gray.save(dst, optimize=True)


def write_grayscale_tex(color_tex: Path) -> Path:
    """Generate the matching _grayscale.tex from the canonical color .tex source."""
    text = color_tex.read_text(encoding="utf-8")
    gs_text = re.sub(
        r"\\usepackage(\[[^\]]*\])?\{python_booklet\}",
        r"\\usepackage[grayscale]{python_booklet}",
        text,
        count=1,
    )
    # Rewrite image paths directly to latex/assets_grayscale/<filename> so TeX never relies on nested paths
    def _rewrite_fig(match: re.Match[str]) -> str:
        prefix = match.group(1)
        img_path = match.group(2)
        filename = Path(img_path).name
        return f"{prefix}../../../assets_grayscale/{filename}}}"

    gs_text = re.sub(r"(\\lessonfig(?:\[[^\]]*\])?\{)([^}]+)\}", _rewrite_fig, gs_text)
    gs_path = color_tex.with_name(f"{color_tex.stem}_grayscale.tex")
    gs_path.write_text(gs_text, encoding="utf-8")
    return gs_path


def find_color_tex_files(filters: list[str]) -> list[Path]:
    all_tex = sorted(
        p for p in CHAPTERS.rglob("*.tex") if not p.stem.endswith("_grayscale")
    )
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
    grayscale_only = "--grayscale-only" in argv
    color_only = "--color-only" in argv
    filters = [a for a in argv if a not in ("--all", "--grayscale-only", "--color-only")]

    targets = find_color_tex_files(filters)
    if not targets:
        print("No matching chapter .tex files found.", file=sys.stderr)
        return 1

    if not color_only:
        build_grayscale_assets()

    for color_tex in targets:
        if not grayscale_only:
            compile_one(color_tex)
        if not color_only:
            gs_tex = write_grayscale_tex(color_tex)
            compile_one(gs_tex)
    return 0


if __name__ == "__main__":
    raise SystemExit(main(sys.argv[1:]))
