"""DSA 03 (Fri 2026-12-25): LC #1 - Two Sum (O(n^2) brute vs O(n) dict).

Shows why replacing a nested pair loop with a complement index dictionary
cuts worst-case comparisons from n(n-1)/2 down to n.
"""


def two_sum_brute(nums: list[int], target: int) -> list[int]:
    """Return matching indices using nested loops in O(n^2) time."""
    n = len(nums)
    for i in range(n):
        for j in range(i + 1, n):
            if nums[i] + nums[j] == target:
                return [i, j]
    return []


def two_sum(nums: list[int], target: int) -> list[int]:
    """Return matching indices in one O(n) pass using a complement dict.

    >>> two_sum([2, 7, 11, 15], 9)
    [0, 1]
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


def main() -> None:
    """Compare brute-force and dictionary solutions on sample cases."""
    print("=== Two Sum (LC #1 · O(n^2) vs O(n) Map) ===")
    for nums, target in [([2, 7, 11, 15], 9), ([3, 2, 4], 6), ([3, 3], 6)]:
        print(f"nums={nums}, target={target} -> brute={two_sum_brute(nums, target)} | map={two_sum(nums, target)}")


if __name__ == "__main__":
    main()
