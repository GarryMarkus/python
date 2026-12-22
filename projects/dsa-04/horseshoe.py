"""DSA 04 (Sat 2026-12-26): CF 228A - Is your horseshoe on the other hoof? (800).

Given 4 horseshoe colors, return how many new colors are needed so all 4
are distinct: 4 - len(set(colors)).
"""


def horseshoes_to_buy(colors: list[int]) -> int:
    """Return the minimum number of horseshoes to replace for 4 distinct colors.

    >>> horseshoes_to_buy([1, 7, 3, 3])
    1
    >>> horseshoes_to_buy([7, 7, 7, 7])
    3
    """
    return 4 - len(set(colors))


def main() -> None:
    """Show duplicate removal via Python set()."""
    print("=== Horseshoe (CF 228A · Set Uniqueness) ===")
    for colors in ([1, 7, 3, 3], [7, 7, 7, 7], [1, 2, 3, 4]):
        print(f"{colors} -> buy {horseshoes_to_buy(colors)}")


if __name__ == "__main__":
    main()
