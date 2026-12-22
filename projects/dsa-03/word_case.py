"""DSA 03 (Fri 2026-12-25): CF 59A - Word (800).

Counting with dict.get():
Count uppercase vs lowercase letters in one O(n) pass.
If uppercase count is strictly greater, convert to upper(); ties go lower().
"""


def normalize_word_case(word: str) -> str:
    """Convert word to upper() only if uppercase letters strictly outnumber lowercase.

    >>> normalize_word_case("HoUse")
    'house'
    >>> normalize_word_case("ViP")
    'VIP'
    >>> normalize_word_case("maTRIx")
    'matrix'
    """
    counts: dict[str, int] = {}
    for ch in word:
        bucket = "upper" if ch.isupper() else "lower"
        counts[bucket] = counts.get(bucket, 0) + 1
    if counts.get("upper", 0) > counts.get("lower", 0):
        return word.upper()
    return word.lower()


def main() -> None:
    """Demonstrate tie-breaking and counting via dict.get()."""
    print("=== Word Case (CF 59A · Counting Dict) ===")
    for sample in ("HoUse", "ViP", "maTRIx"):
        print(f"{sample} -> {normalize_word_case(sample)}")


if __name__ == "__main__":
    main()
