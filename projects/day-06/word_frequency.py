"""Day 6 Lab: Word-Frequency Analyzer using dicts, sets, and tuples."""


def clean_word(raw):
    letters = ""
    for ch in raw:
        if ch.isalnum():
            letters += ch
    return letters


def count_words(text):
    counts = {}
    for raw in text.lower().split():
        word = clean_word(raw)
        if word:
            counts[word] = counts.get(word, 0) + 1
    return counts


def sort_key(pair):
    word, freq = pair
    return (-freq, word)


def top_words(counts, limit=5):
    ranked = sorted(counts.items(), key=sort_key)
    return ranked[:limit]


def shared_and_unique_words(text_a, text_b):
    set_a = set(count_words(text_a))
    set_b = set(count_words(text_b))
    return {
        "union": sorted(set_a | set_b),
        "intersection": sorted(set_a & set_b),
    }


def summarize(counts):
    lines = [f"Unique: {len(counts)} | Total: {sum(counts.values())}"]
    for word, freq in top_words(counts):
        lines.append(f"  {word}: {freq}")
    return "\n".join(lines)


def main():
    sample = "Data structures turn slow code into fast code; fast code scales."
    print(summarize(count_words(sample)))
    compare = shared_and_unique_words("python lists dicts", "python sets dicts")
    print("Shared words:", compare["intersection"])


if __name__ == "__main__":
    main()
