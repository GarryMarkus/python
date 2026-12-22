"""Day 11 DSA Lab 1: LeetCode #1 Two Sum (O(n) complement hash map).

Stores each visited number's index inside a dict so checking whether
(target - num) already appeared runs in O(1) average time.
"""


def two_sum(nums: list[int], target: int) -> list[int]:
    """Return indices [i, j] with nums[i] + nums[j] == target, or [].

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
    """Print sample Two Sum results from the terminal."""
    print("=== LeetCode #1 Two Sum ===")
    for nums, target in [([2, 7, 11, 15], 9), ([3, 2, 4], 6), ([3, 3], 6)]:
        print(f"nums={nums}, target={target} -> {two_sum(nums, target)}")


if __name__ == "__main__":
    main()
