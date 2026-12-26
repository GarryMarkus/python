"""Day 7 Lab 2: Word-Frequency Analyzer with .txt file input and output."""

from pathlib import Path


def count_words(text):
    counts = {}
    for raw in text.lower().split():
        word = ""
        for ch in raw:
            if ch.isalnum():
                word += ch
        if word:
            counts[word] = counts.get(word, 0) + 1
    return counts


def sort_key(pair):
    word, freq = pair
    return (-freq, word)


def save_word_report(input_path, output_path):
    text = Path(input_path).read_text(encoding="utf-8")
    counts = count_words(text)
    ranked = sorted(counts.items(), key=sort_key)

    with open(output_path, "w", encoding="utf-8") as file:
        for word, freq in ranked:
            file.write(f"{word}: {freq}\n")
    return ranked


def main():
    folder = Path(__file__).parent
    sample_in = folder / "sample_notes.txt"
    sample_out = folder / "word_report.txt"
    if not sample_in.exists():
        sample_in.write_text("Code clean, test clean, write clear code.\n", encoding="utf-8")

    ranked = save_word_report(sample_in, sample_out)
    for word, freq in ranked:
        print(f"{word}: {freq}")


if __name__ == "__main__":
    main()
