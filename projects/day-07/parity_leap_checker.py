"""Day 7 Lab 02: Parity & Leap-Year Checker using logical operators.

Demonstrates Pythonic boolean returns, modulo parity checks, sign testing,
and the Gregorian leap-year rule using and, or, and not.
"""


def is_even(number: int) -> bool:
    """Return True when number divides evenly by 2.

    >>> is_even(42)
    True
    >>> is_even(-7)
    False
    """
    return number % 2 == 0


def is_leap_year(year: int) -> bool:
    """Return True when year is a Gregorian leap year (year >= 1).

    >>> is_leap_year(2000)
    True
    >>> is_leap_year(1900)
    False
    >>> is_leap_year(2024)
    True
    >>> is_leap_year(2025)
    False
    """
    if year < 1:
        raise ValueError("Year must be a positive integer.")
    return (year % 4 == 0 and year % 100 != 0) or (year % 400 == 0)


def describe_number(number: int) -> str:
    """Return a sentence describing a number's parity and sign.

    >>> describe_number(0)
    '0 is even and zero.'
    >>> describe_number(-5)
    '-5 is odd and negative.'
    """
    parity = "even" if is_even(number) else "odd"
    if number > 0:
        sign = "positive"
    elif number < 0:
        sign = "negative"
    else:
        sign = "zero"
    return f"{number} is {parity} and {sign}."


def describe_year(year: int) -> str:
    """Return a readable explanation of whether year is a leap year."""
    if is_leap_year(year):
        return f"{year} is a leap year (366 days)."
    return f"{year} is a common year (365 days)."


def main() -> None:
    """Run an interactive parity and leap-year checker CLI."""
    print("=== Parity & Leap-Year Checker (Day 7) ===")
    choice = input("Choose (1) Number parity, (2) Leap year: ").strip()
    try:
        if choice == "1":
            number = int(input("Enter a whole number: ").strip())
            print(describe_number(number))
        elif choice == "2":
            year = int(input("Enter a year (e.g. 2024): ").strip())
            print(describe_year(year))
        else:
            print("Invalid choice. Enter 1 or 2.")
    except ValueError as error:
        print(f"Check your input: {error}")


if __name__ == "__main__":
    main()
