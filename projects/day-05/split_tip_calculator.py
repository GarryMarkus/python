"""Split a restaurant bill fairly, keeping every cent accounted for."""

DEFAULT_TIP = 15


def parse_bill(text: str) -> int:
    """Convert a nonnegative dollar amount with up to two decimals to cents."""
    amount = text.strip().removeprefix("$").strip()
    dollars, _, fraction = amount.partition(".")
    if not dollars.isdecimal() or len(fraction) > 2:
        raise ValueError("Enter a bill like $24.50.")
    if fraction and not fraction.isdecimal():
        raise ValueError("Use digits after the decimal point.")
    return int(dollars) * 100 + int(fraction.ljust(2, "0"))


def tip_cents(bill: int, percent: int = DEFAULT_TIP) -> int:
    """Return the tip in cents, rounding half a cent up."""
    if bill < 0 or percent < 0:
        raise ValueError("Bill and tip must be nonnegative.")
    return (bill * percent + 50) // 100


def money(cents: int) -> str:
    """Format a nonnegative number of cents as dollars."""
    dollars, change = divmod(cents, 100)
    return f"${dollars}.{change:02d}"


def split_bill(total: int, people: int) -> tuple[int, int]:
    """Return base cents per person and how many pay one cent more."""
    if people < 1:
        raise ValueError("Enter at least one person.")
    if total < 0:
        raise ValueError("The total must be nonnegative.")
    return divmod(total, people)


def main() -> None:
    """Read a bill, tip and group size, then print the exact split."""
    try:
        bill = parse_bill(input("Bill: "))
        raw_tip = input(f"Tip % (Enter for {DEFAULT_TIP}): ").strip()
        percent = int(raw_tip.removesuffix("%")) if raw_tip else DEFAULT_TIP
        people = int(input("People: "))
        tip = tip_cents(bill, percent)
        total = bill + tip
        base, extra = split_bill(total, people)
    except ValueError as error:
        print(f"Check your input: {error}")
        return

    print(f"Tip: {money(tip)}")
    print(f"Total: {money(total)}")
    if extra:
        print(f"{extra} x {money(base + 1)}")
    print(f"{people - extra} x {money(base)}")


if __name__ == "__main__":
    main()
