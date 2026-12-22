"""DSA 01 (Tue 2026-12-22): CF 71A - Way Too Long Words (800).

Plain-English check in O(n) time (where n is the word length):
If len(word) <= 10, keep it unchanged. Otherwise return
first letter + count of skipped middle letters + last letter.
"""


def abbreviate_word(word: str) -> str:
    """Shorten words strictly longer than 10 characters.

    >>> abbreviate_word("word")
    'word'
    >>> abbreviate_word("localization")
    'l10n'
    >>> abbreviate_word("internationalization")
    'i18n'
    """
    cleaned = word.strip()
    if len(cleaned) <= 10:
        return cleaned
    return f"{cleaned[0]}{len(cleaned) - 2}{cleaned[-1]}"


def main() -> None:
    """Demonstrate abbreviating short, boundary (10), and long words."""
    print("=== Way Too Long Words (CF 71A · O(n)) ===")
    samples = [
        "word",
        "characters",
        "localization",
        "internationalization",
        "pneumonoultramicroscopicsilicovolcanoconiosis",
    ]
    for word in samples:
        print(f"{word} -> {abbreviate_word(word)}")


if __name__ == "__main__":
    main()
