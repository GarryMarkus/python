"""Day 9 DSA Lab: LeetCode #217 Contains Duplicate (O(n^2) vs O(n) set).

Contrasts nested-loop brute force against a hash-set single pass and counts
exact comparisons on worst-case inputs with no duplicates.
"""


def contains_duplicate_brute(nums: list[int]) -> bool:
    """Return True if nums has any repeated value in O(n^2) time, O(1) space.

    >>> contains_duplicate_brute([1, 2, 3, 1])
    True
    >>> contains_duplicate_brute([1, 2, 3, 4])
    False
    """
    n = len(nums)
    for i in range(n):
        for j in range(i + 1, n):
            if nums[i] == nums[j]:
                return True
    return False


def contains_duplicate_set(nums: list[int]) -> bool:
    """Return True if nums has any repeated value in O(n) time, O(n) space.

    >>> contains_duplicate_set([1, 2, 3, 1])
    True
    >>> contains_duplicate_set([1, 2, 3, 4])
    False
    """
    seen: set[int] = set()
    for value in nums:
        if value in seen:
            return True
        seen.add(value)
    return False


def compare_step_counts(size: int) -> tuple[int, int]:
    """Return (brute_checks, set_checks) on a unique list of length size."""
    nums = list(range(size))
    brute_checks = 0
    for i in range(size):
        for j in range(i + 1, size):
            brute_checks += 1
            if nums[i] == nums[j]:
                break

    seen: set[int] = set()
    set_checks = 0
    for value in nums:
        set_checks += 1
        if value in seen:
            break
        seen.add(value)

    return brute_checks, set_checks


def main() -> None:
    """Print step counts showing how O(n^2) diverges from O(n)."""
    print("=== LeetCode #217 Contains Duplicate: Step Growth ===")
    for size in (10, 50, 200):
        brute_steps, set_steps = compare_step_counts(size)
        print(f"n={size:<4} -> brute: {brute_steps:<6} checks | set: {set_steps} checks")


if __name__ == "__main__":
    main()
