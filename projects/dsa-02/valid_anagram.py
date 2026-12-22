"""Day 10 DSA Lab 2: LeetCode #242 Valid Anagram (O(n) frequency count).

Shows how counting characters with a dict runs in O(n) time instead of
O(n log n) sorting, plus an early-exit length check.
"""


def is_anagram(s: str, t: str) -> bool:
    """Return True if s and t contain the same characters in any order.

    >>> is_anagram("anagram", "nagaram")
    True
    >>> is_anagram("rat", "car")
    False
    """
    if len(s) != len(t):
        return False

    counts: dict[str, int] = {}
    for ch in s:
        counts[ch] = counts.get(ch, 0) + 1
    for ch in t:
        if ch not in counts:
            return False
        counts[ch] -= 1
        if counts[ch] == 0:
            del counts[ch]
    return not counts


def is_anagram_sorted(s: str, t: str) -> bool:
    """Return True if s and t match after sorting (O(n log n) baseline).

    >>> is_anagram_sorted("listen", "silent")
    True
    """
    return sorted(s) == sorted(t)


def main() -> None:
    """Run sample anagram checks from the terminal."""
    print("=== LeetCode #242 Valid Anagram ===")
    for first, second in [("anagram", "nagaram"), ("rat", "car"), ("aacc", "ccac")]:
        print(f"{first!r} vs {second!r} -> {is_anagram(first, second)}")


if __name__ == "__main__":
    main()
