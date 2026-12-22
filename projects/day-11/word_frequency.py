"""Day 11 Python Lab: Compact Word-Frequency Counter using dict methods.

Demonstrates .get(), .items(), .keys(), and .values() while normalizing
punctuation and reporting words sorted by descending frequency.
"""


def count_words(text: str) -> dict[str, int]:
    """Return a dict mapping each lowercase word in text to its count.

    >>> count_words("Python, python! Learn code and python.")
    {'python': 3, 'learn': 1, 'code': 1, 'and': 1}
    """
    counts: dict[str, int] = {}
    for raw_token in text.casefold().split():
        word = "".join(ch for ch in raw_token if ch.isalnum())
        if word:
            counts[word] = counts.get(word, 0) + 1
    return counts


def top_words(counts: dict[str, int], limit: int = 5) -> list[tuple[str, int]]:
    """Return up to limit (word, count) pairs sorted by count desc, word asc.

    >>> top_words({'b': 2, 'a': 2, 'c': 5}, limit=2)
    [('c', 5), ('a', 2)]
    """
    ranked = sorted(counts.items(), key=lambda pair: (-pair[1], pair[0]))
    return ranked[:limit]


def summarize(counts: dict[str, int]) -> str:
    """Return a short report using .keys(), .values(), and .items()."""
    unique_total = len(counts.keys())
    word_total = sum(counts.values())
    lines = [f"Unique: {unique_total} | Total: {word_total}"]
    for word, freq in top_words(counts):
        lines.append(f"  {word}: {freq}")
    return "\n".join(lines)


def main() -> None:
    """Run the word-frequency counter on a sample sentence."""
    sample = "Data structures turn slow code into fast code; fast code scales."
    print("=== Word-Frequency Counter (Day 11) ===")
    print(summarize(count_words(sample)))


if __name__ == "__main__":
    main()
