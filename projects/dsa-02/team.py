"""DSA 02 (Wed 2026-12-23): CF 231A - Team (800).

1D list row summing & counting:
Each problem has 3 confidence flags (0 or 1). Count rows whose sum is >= 2.
"""


def count_solvable_problems(rows: list[list[int]]) -> int:
    """Count how many 3-person rows have at least two confident members.

    >>> count_solvable_problems([[1, 1, 0], [1, 1, 1], [1, 0, 0]])
    2
    """
    return sum(1 for votes in rows if sum(votes) >= 2)


def main() -> None:
    """Run sample Team vote matrices."""
    sample = [
        [1, 1, 0],
        [1, 1, 1],
        [1, 0, 0],
    ]
    print("=== Team (CF 231A · 1D List Counting) ===")
    print(f"Rows    : {sample}")
    print(f"Solvable: {count_solvable_problems(sample)}")


if __name__ == "__main__":
    main()
