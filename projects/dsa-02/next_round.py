"""DSA 02 (Wed 2026-12-23): CF 158A - Next Round (800).

1D list indexing & threshold guard:
Advance contestants whose score is >= the k-th place score (1-based) AND > 0.
Watch the classic trap: a cutoff score of 0 does NOT advance zero-scorers.
"""


def count_advancing(scores: list[int], k: int) -> int:
    """Count contestants advancing using 1-based cutoff position k.

    >>> count_advancing([10, 9, 8, 7, 7, 7, 5, 5], 5)
    6
    >>> count_advancing([0, 0, 0, 0], 2)
    0
    """
    if not scores or not (1 <= k <= len(scores)):
        raise ValueError("k must be a valid 1-based position in scores.")
    cutoff = scores[k - 1]
    return sum(1 for score in scores if score >= cutoff and score > 0)


def main() -> None:
    """Demonstrate tie inclusion and the positive-score guard."""
    print("=== Next Round (CF 158A · 1D Indexing) ===")
    print(f"Ties example   : {count_advancing([10, 9, 8, 7, 7, 7, 5, 5], 5)}")
    print(f"All-zero cutoff: {count_advancing([0, 0, 0, 0], 2)}")


if __name__ == "__main__":
    main()
