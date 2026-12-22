"""DSA 04 (Sat 2026-12-26): LC #217 - Contains Duplicate (O(n) set).

Check whether any integer repeats by trading O(n) space for O(1) average
membership checks in a Python set.
"""


def contains_duplicate(nums: list[int]) -> bool:
    """Return True if any element appears at least twice.

    >>> contains_duplicate([1, 2, 3, 1])
    True
    >>> contains_duplicate([1, 2, 3, 4])
    False
    """
    seen: set[int] = set()
    for value in nums:
        if value in seen:
            return True
        seen.add(value)
    return False


def main() -> None:
    """Demonstrate duplicate detection using a seen set."""
    print("=== Contains Duplicate (LC #217 · Seen Set) ===")
    for nums in ([1, 2, 3, 1], [1, 2, 3, 4], [1, 1, 1, 3, 3, 4]):
        print(f"{nums} -> {contains_duplicate(nums)}")


if __name__ == "__main__":
    main()
