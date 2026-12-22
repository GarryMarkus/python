"""DSA 01 (Tue 2026-12-22): CF 4A - Watermelon (800).

Plain-English check in O(1) time and O(1) space:
Split weight w into two positive even integers iff w is even AND w > 2.
Watch the classic trap: w = 2 is even, but 2 = 1 + 1 (not even parts).
"""


def can_split_watermelon(weight: int) -> bool:
    """Return True if weight splits into two positive even parts.

    >>> can_split_watermelon(8)
    True
    >>> can_split_watermelon(2)
    False
    >>> can_split_watermelon(5)
    False
    """
    return weight > 2 and weight % 2 == 0


def format_answer(weight: int) -> str:
    """Return 'YES' or 'NO' matching standard judge output."""
    return "YES" if can_split_watermelon(weight) else "NO"


def main() -> None:
    """Print sample checks demonstrating O(1) parity logic."""
    print("=== Watermelon (CF 4A · O(1)) ===")
    for w in (2, 4, 5, 8, 100):
        print(f"w={w:<3} -> {format_answer(w)}")


if __name__ == "__main__":
    main()
