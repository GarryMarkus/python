"""Day 12 DSA Blind Recall: All 4 Week 2 Hashing Problems in One File.

Attempt each function from a blank file first without notes, then compare
against these O(n) / O(n * k) reference implementations:
  - #217 Contains Duplicate
  - #242 Valid Anagram
  - #1   Two Sum
  - #49  Group Anagrams
"""


def contains_duplicate(nums: list[int]) -> bool:
    """#217: Return True if any value appears twice — O(n) time, O(n) space.

    >>> contains_duplicate([1, 2, 3, 1])
    True
    >>> contains_duplicate([1, 2, 3, 4])
    False
    """
    seen: set[int] = set()
    for num in nums:
        if num in seen:
            return True
        seen.add(num)
    return False


def is_anagram(s: str, t: str) -> bool:
    """#242: Return True if s and t share exact character frequencies — O(n).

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


def two_sum(nums: list[int], target: int) -> list[int]:
    """#1: Return indices [i, j] summing to target — O(n) complement dict.

    >>> two_sum([2, 7, 11, 15], 9)
    [0, 1]
    >>> two_sum([3, 3], 6)
    [0, 1]
    """
    seen_index: dict[int, int] = {}
    for idx, num in enumerate(nums):
        need = target - num
        if need in seen_index:
            return [seen_index[need], idx]
        seen_index[num] = idx
    return []


def group_anagrams(words: list[str]) -> list[list[str]]:
    """#49: Group lowercase ASCII words by 26-int count tuple — O(n * k).

    >>> sorted(sorted(g) for g in group_anagrams(["eat", "tea", "tan", "ate"]))
    [['ate', 'eat', 'tea'], ['tan']]
    """
    groups: dict[tuple[int, ...], list[str]] = {}
    for word in words:
        counts = [0] * 26
        for ch in word:
            counts[ord(ch) - ord("a")] += 1
        key = tuple(counts)
        groups.setdefault(key, []).append(word)
    return list(groups.values())


if __name__ == "__main__":
    print("#217:", contains_duplicate([1, 2, 3, 1]))
    print("#242:", is_anagram("anagram", "nagaram"))
    print("#1  :", two_sum([2, 7, 11, 15], 9))
    print("#49 :", group_anagrams(["eat", "tea", "tan", "ate", "nat", "bat"]))
