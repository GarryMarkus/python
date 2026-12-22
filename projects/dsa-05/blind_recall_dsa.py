"""DSA 05 (Sun 2026-12-27): Blind Recall — Complement Lookup & Duplicate Detection.

Re-solve both core Week 2 LeetCode Easy patterns from a blank file with zero
notes:
1. Two Sum (complement dict, check before storing)
2. Contains Duplicate (seen set)
"""


def two_sum(nums: list[int], target: int) -> list[int]:
    """Return indices of two distinct numbers summing to target in O(n).

    >>> two_sum([3, 3], 6)
    [0, 1]
    """
    seen_index: dict[int, int] = {}
    for index, value in enumerate(nums):
        complement = target - value
        if complement in seen_index:
            return [seen_index[complement], index]
        seen_index[value] = index
    return []


def contains_duplicate(nums: list[int]) -> bool:
    """Return True if any element appears at least twice in O(n).

    >>> contains_duplicate([1, 2, 3, 1])
    True
    """
    seen: set[int] = set()
    for value in nums:
        if value in seen:
            return True
        seen.add(value)
    return False


def main() -> None:
    """Quick smoke run for both blind-recall solutions."""
    print("=== Blind Recall Check (Day 5) ===")
    print(f"Two Sum           : {two_sum([2, 7, 11, 15], 9)}")
    print(f"Contains Duplicate: {contains_duplicate([1, 2, 3, 1])}")


if __name__ == "__main__":
    main()
