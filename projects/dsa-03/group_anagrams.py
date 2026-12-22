"""Day 11 DSA Lab 2: LeetCode #49 Group Anagrams (26-char count tuple key).

Groups words in O(n * k) time (k = average word length) by using an
immutable 26-slot frequency tuple as the dict key.
"""


def letter_key(word: str) -> tuple[int, ...]:
    """Return a hashable 26-int frequency tuple for lowercase ASCII word.

    >>> letter_key("eat") == letter_key("tea")
    True
    >>> letter_key("eat") == letter_key("tan")
    False
    """
    counts = [0] * 26
    for ch in word:
        counts[ord(ch) - ord("a")] += 1
    return tuple(counts)


def group_anagrams(words: list[str]) -> list[list[str]]:
    """Group lowercase ASCII anagrams together using a 26-count tuple key.

    >>> sorted(sorted(g) for g in group_anagrams(["eat", "tea", "tan", "ate"]))
    [['ate', 'eat', 'tea'], ['tan']]
    """
    groups: dict[tuple[int, ...], list[str]] = {}
    for word in words:
        key = letter_key(word)
        groups.setdefault(key, []).append(word)
    return list(groups.values())


def main() -> None:
    """Print grouped anagrams for the classic sample list."""
    words = ["eat", "tea", "tan", "ate", "nat", "bat"]
    print("=== LeetCode #49 Group Anagrams ===")
    print(group_anagrams(words))


if __name__ == "__main__":
    main()
