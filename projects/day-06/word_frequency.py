"""Day 6 Lab: Word-Frequency Analyzer using dicts, sets, and tuples."""


def count_words(text):
    counts = {}
    for raw in text.casefold().split():
        word = "".join(ch for ch in raw if ch.isalnum())
        if word:
            counts[word] = counts.get(word, 0) + 1
    return counts


def top_words(counts, limit=5):
    ranked = sorted(counts.items(), key=lambda pair: (-pair[1], pair[0]))
    return ranked[:limit]


def shared_and_unique_words(text_a, text_b):
    set_a = set(count_words(text_a).keys())
    set_b = set(count_words(text_b).keys())
    return {
        "union": sorted(set_a | set_b),
        "intersection": sorted(set_a & set_b),
    }


def summarize(counts):
    unique = len(counts.keys())
    total = sum(counts.values())
    lines = [f"Unique: {unique} | Total: {total}"]
    for word, freq in top_words(counts):
        lines.append(f"  {word}: {freq}")
    return "\n".join(lines)


def main():
    sample = "Data structures turn slow code into fast code; fast code scales."
    print("=== Word-Frequency Analyzer (Day 6) ===")
    print(summarize(count_words(sample)))
    compare = shared_and_unique_words("python lists dicts", "python sets dicts")
    print("Shared words:", compare["intersection"])


if __name__ == "__main__":
    main()
