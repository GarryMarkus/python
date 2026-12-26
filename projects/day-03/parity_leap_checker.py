"""Day 3 Lab 2: Parity & Leap-Year Checker."""


def is_even(number):
    return number % 2 == 0


def is_leap_year(year):
    if year < 1:
        raise ValueError("Year must be a positive integer.")
    return (year % 4 == 0 and year % 100 != 0) or (year % 400 == 0)


def describe_number(number):
    if is_even(number):
        parity = "even"
    else:
        parity = "odd"

    if number > 0:
        sign = "positive"
    elif number < 0:
        sign = "negative"
    else:
        sign = "zero"

    return f"{number} is {parity} and {sign}."


def describe_year(year):
    if is_leap_year(year):
        return f"{year} is a leap year (366 days)."
    return f"{year} is a common year (365 days)."


def main():
    print("=== Parity & Leap-Year Checker ===")
    choice = input("Choose (1) Number parity, (2) Leap year: ").strip()
    if choice == "1":
        number = int(input("Enter a whole number: ").strip())
        print(describe_number(number))
    elif choice == "2":
        year = int(input("Enter a year (e.g. 2024): ").strip())
        print(describe_year(year))
    else:
        print("Invalid choice. Enter 1 or 2.")


if __name__ == "__main__":
    main()
