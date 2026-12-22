"""DSA 04 (Sat 2026-12-26): CF 236A - Boy or Girl (800).

Count distinct characters in a username with len(set(username)).
Even distinct count -> 'CHAT WITH HER!'; odd -> 'IGNORE HIM!'.
"""


def classify_username(username: str) -> str:
    """Return standard output based on parity of distinct characters.

    >>> classify_username("wjmzbmr")
    'CHAT WITH HER!'
    >>> classify_username("xiaodao")
    'IGNORE HIM!'
    """
    distinct = len(set(username.strip()))
    return "CHAT WITH HER!" if distinct % 2 == 0 else "IGNORE HIM!"


def main() -> None:
    """Run sample usernames through set uniqueness parity."""
    print("=== Boy or Girl (CF 236A · Distinct Parity) ===")
    for name in ("wjmzbmr", "xiaodao", "sevenkplus"):
        print(f"{name:<12} ({len(set(name))} distinct) -> {classify_username(name)}")


if __name__ == "__main__":
    main()
