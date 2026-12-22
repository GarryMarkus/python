"""Day 6 Review 3: Split & Tip Calculator rebuilt in exact integer cents.

Parses dollars without float rounding drift, computes the tip once in cents,
and uses divmod() to distribute any leftover cents cleanly across diners.
"""

DEFAULT_TIP: int = 15


def parse_bill(text: str) -> int:
    """Convert a nonnegative dollar string (<= 2 decimals) into cents.

    >>> parse_bill("$12.5")
    1250
    >>> parse_bill("40")
    4000
    """
    cleaned = text.strip().removeprefix("$").strip()
    dollars, _, fraction = cleaned.partition(".")
    if not dollars.isdecimal() or len(fraction) > 2:
        raise ValueError("Enter a bill like $24.50.")
    if fraction and not fraction.isdecimal():
        raise ValueError("Use digits after the decimal point.")
    return int(dollars) * 100 + int(fraction.ljust(2, "0"))


def tip_cents(bill: int, percent: int = DEFAULT_TIP) -> int:
    """Return the tip in integer cents, rounding half a cent upward.

    >>> tip_cents(1000, 15)
    150
    >>> tip_cents(10, 15)
    2
    """
    if bill < 0 or percent < 0:
        raise ValueError("Bill and tip must be nonnegative.")
    return (bill * percent + 50) // 100


def money(cents: int) -> str:
    """Format a nonnegative integer cent count as a dollar string.

    >>> money(305)
    '$3.05'
    """
    dollars, change = divmod(cents, 100)
    return f"${dollars}.{change:02d}"


def split_bill(total: int, people: int) -> tuple[int, int]:
    """Return (base_cents, extra_diners) using exact integer division.

    >>> split_bill(1150, 3)
    (383, 1)
    """
    if people < 1:
        raise ValueError("Enter at least one person.")
    if total < 0:
        raise ValueError("Total must be nonnegative.")
    return divmod(total, people)


def format_receipt(bill: int, tip: int, people: int) -> str:
    """Return a multi-line receipt proving every cent is accounted for."""
    total = bill + tip
    base, extra = split_bill(total, people)
    lines = [
        f"Tip: {money(tip)}",
        f"Total: {money(total)}",
    ]
    if extra:
        lines.append(f"{extra} x {money(base + 1)}")
    lines.append(f"{people - extra} x {money(base)}")
    return "\n".join(lines)


def main() -> None:
    """Read bill, tip %, and group size, then print the exact split."""
    try:
        bill = parse_bill(input("Bill: "))
        raw_tip = input(f"Tip % (Enter for {DEFAULT_TIP}): ").strip()
        percent = int(raw_tip.removesuffix("%")) if raw_tip else DEFAULT_TIP
        people = int(input("People: "))
        tip = tip_cents(bill, percent)
        print(format_receipt(bill, tip, people))
    except ValueError as error:
        print(f"Check your input: {error}")


if __name__ == "__main__":
    main()
