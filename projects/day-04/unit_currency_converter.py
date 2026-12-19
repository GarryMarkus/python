"""Unit and currency converter with scope isolation, type hints, and PEP 8.

All conversions are pure local functions with explicit parameters and return
types. User input, menus, and printed output stay isolated inside main().
"""

KM_TO_MILES_FACTOR: float = 0.621371
DEFAULT_USD_TO_INR: float = 83.5


def km_to_miles(
    kilometers: float,
    factor: float = KM_TO_MILES_FACTOR,
) -> float:
    """Convert kilometers into miles rounded to 2 decimal places."""
    return round(kilometers * factor, 2)


def celsius_to_fahrenheit(celsius: float) -> float:
    """Convert a Celsius temperature to Fahrenheit rounded to 2 decimals."""
    return round((celsius * 9 / 5) + 32, 2)


def usd_to_inr(amount: float, rate: float = DEFAULT_USD_TO_INR) -> float:
    """Convert USD to INR using the given or default exchange rate."""
    return round(amount * rate, 2)


def read_float(prompt: str) -> float:
    """Read and parse a floating-point number from standard input."""
    raw_value: str = input(prompt).strip()
    return float(raw_value)


def run_converter(choice: str) -> str:
    """Run the chosen conversion workflow and return a formatted result."""
    if choice == "1":
        kilometers: float = read_float("Enter kilometers: ")
        miles: float = km_to_miles(kilometers)
        return f"{kilometers} km = {miles} miles"

    if choice == "2":
        celsius: float = read_float("Enter Celsius: ")
        fahrenheit: float = celsius_to_fahrenheit(celsius)
        return f"{celsius} C = {fahrenheit} F"

    if choice == "3":
        usd_amount: float = read_float("Enter USD amount: ")
        rate_prompt: str = (
            f"Exchange rate (press Enter for default {DEFAULT_USD_TO_INR}): "
        )
        rate_text: str = input(rate_prompt).strip()
        inr_amount: float = (
            usd_to_inr(usd_amount)
            if rate_text == ""
            else usd_to_inr(usd_amount, float(rate_text))
        )
        return f"${usd_amount:.2f} USD = INR {inr_amount:.2f}"

    return "Invalid choice. Please enter 1, 2, or 3."


def main() -> None:
    """Run the interactive CLI unit and currency converter."""
    print("=== Unit & Currency Converter (Day 4 Refactored) ===")
    choice: str = input("Choose (1) km->mi, (2) C->F, (3) USD->INR: ").strip()
    try:
        output_line: str = run_converter(choice)
    except ValueError:
        print("Enter a valid number.")
        return
    print(output_line)


if __name__ == "__main__":
    main()
