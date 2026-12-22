"""Day 13 DSA Lab: #347 Top K Frequent Elements using O(n) bucket sort.

Also includes a collections.Counter comparison helper so you can see the
everyday standard-library shortcut next to the linear-time interview pattern.
"""

from collections import Counter


def top_k_frequent(nums: list[int], k: int) -> list[int]:
    """Return the k most frequent integers in O(n) time via frequency buckets.

    >>> top_k_frequent([1, 1, 1, 2, 2, 3], 2)
    [1, 2]
    >>> top_k_frequent([1], 1)
    [1]
    """
    if k <= 0 or not nums:
        return []

    counts: dict[int, int] = {}
    for value in nums:
        counts[value] = counts.get(value, 0) + 1

    buckets: list[list[int]] = [[] for _ in range(len(nums) + 1)]
    for value, freq in counts.items():
        buckets[freq].append(value)

    result: list[int] = []
    for freq in range(len(buckets) - 1, 0, -1):
        for value in buckets[freq]:
            result.append(value)
            if len(result) == k:
                return result
    return result


def top_k_via_counter(nums: list[int], k: int) -> list[int]:
    """Return the k most frequent integers using collections.Counter."""
    if k <= 0 or not nums:
        return []
    return [value for value, _ in Counter(nums).most_common(k)]


def main() -> None:
    """Demonstrate #347 bucket sort vs Counter.most_common."""
    sample = [1, 1, 1, 2, 2, 3]
    k = 2
    print("=== #347 Top K Frequent Elements (Day 13) ===")
    print(f"Input  : nums={sample}, k={k}")
    print(f"Buckets: {top_k_frequent(sample, k)}")
    print(f"Counter: {top_k_via_counter(sample, k)}")
    neg = [-1, -1, 2, 2, 2, 3]
    print(f"Negs   : {top_k_frequent(neg, 2)}")


if __name__ == "__main__":
    main()
