"""Self-checks for Day 7 (safe_calculator.py and word_frequency_io.py)."""

from pathlib import Path
import tempfile

from safe_calculator import safe_calculate
from word_frequency_io import save_word_report

with tempfile.TemporaryDirectory() as tmp:
    tmp_dir = Path(tmp)
    log_file = tmp_dir / "history.txt"
    assert safe_calculate("100", "/", "4", log_file) == "100.0 / 4.0 = 25.0"
    assert "cannot divide by zero" in safe_calculate("10", "/", "0", log_file)
    assert "Error:" in safe_calculate("oops", "+", "2", log_file)
    lines = log_file.read_text(encoding="utf-8").splitlines()
    assert len(lines) == 3

    in_txt = tmp_dir / "notes.txt"
    out_txt = tmp_dir / "report.txt"
    in_txt.write_text("Python, Python! Test clean code and python.", encoding="utf-8")
    ranked = save_word_report(in_txt, out_txt)
    assert ranked[0] == ("python", 3)
    assert "python: 3" in out_txt.read_text(encoding="utf-8")

    try:
        save_word_report(tmp_dir / "missing.txt", out_txt)
    except FileNotFoundError:
        pass
    else:
        raise AssertionError("missing input file did not raise FileNotFoundError")

print("All Day 7 checks passed.")
