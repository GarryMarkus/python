"""Day 7 Lab 02: Word-Frequency Analyzer with .txt file input/output."""

from pathlib import Path


def count_words(text):
    counts = {}
    for raw in text.casefold().split():
        word = "".join(ch for ch in raw if ch.isalnum())
        if word:
            counts[word] = counts.get(word, 0) + 1
    return counts


def save_word_report(input_path, output_path):
    in_file = Path(input_path)
    out_file = Path(output_path)
    try:
        text = in_file.read_text(encoding="utf-8")
    except FileNotFoundError:
        raise FileNotFoundError(f"Input file not found: {in_file}")

    counts = count_words(text)
    ranked = sorted(counts.items(), key=lambda pair: (-pair[1], pair[0]))
    lines = [f"{word}: {freq}" for word, freq in ranked]
    out_file.parent.mkdir(parents=True, exist_ok=True)
    with open(out_file, "w", encoding="utf-8") as file:
        file.write("\n".join(lines) + ("\n" if lines else ""))
    return ranked


def main():
    print("=== Word-Frequency File I/O (Day 7) ===")
    folder = Path(__file__).parent
    sample_in = folder / "sample_notes.txt"
    sample_out = folder / "word_report.txt"
    if not sample_in.exists():
        sample_in.write_text("Code clean, test clean, write clear code.\n", encoding="utf-8")
    ranked = save_word_report(sample_in, sample_out)
    for word, freq in ranked:
        print(f"  {word}: {freq}")
    print(f"Report saved to {sample_out.name}")


if __name__ == "__main__":
    main()
