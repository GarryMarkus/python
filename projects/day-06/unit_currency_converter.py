"""Day 6 Review 2: Unit & Currency Converter rebuilt from memory.

Uses pure typed functions, UPPER_CASE constants, a keyword-only optional
exchange rate so arguments cannot be swapped, and clean main() isolation.
"""

KM_TO_MILES_FACTOR: float = 0.621371
DEFAULT_USD_TO_INR: float = 83.5


def km_to_miles(
    kilometers: float,
    *,
    factor: float = KM_TO_MILES_FACTOR,
) -> float:
    """Return kilometers converted to miles, rounded to 2 decimal places.

    >>> km_to_miles(10)
    6.21
    """
    return round(kilometers * factor, 2)


def celsius_to_fahrenheit(celsius: float) -> float:
    """Return a Celsius temperature in Fahrenheit, rounded to 2 decimals.

    >>> celsius_to_fahrenheit(100)
    212.0
    """
    return round((celsius * 9 / 5) + 32, 2)


def usd_to_inr(
    amount: float,
    *,
    rate: float = DEFAULT_USD_TO_INR,
) -> float:
    """Return USD converted to INR using a keyword-only exchange rate.

    >>> usd_to_inr(10)
    835.0
    >>> usd_to_inr(10, rate=85.0)
    850.0
    """
    if rate <= 0:
        raise ValueError("Exchange rate must be positive.")
    return round(amount * rate, 2)


def read_float(prompt: str) -> float:
    """Read and parse a floating-point number from standard input."""
    return float(input(prompt).strip())


def run_converter(choice: str) -> str:
    """Run one selected conversion flow and return its formatted output."""
    if choice == "1":
        kilometers = read_float("Enter kilometers: ")
        return f"{kilometers} km = {km_to_miles(kilometers)} miles"

    if choice == "2":
        celsius = read_float("Enter Celsius: ")
        return f"{celsius} C = {celsius_to_fahrenheit(celsius)} F"

    if choice == "3":
        usd_amount = read_float("Enter USD amount: ")
        prompt = f"Exchange rate (Enter for {DEFAULT_USD_TO_INR}): "
        rate_text = input(prompt).strip()
        if rate_text:
            inr_amount = usd_to_inr(usd_amount, rate=float(rate_text))
        else:
            inr_amount = usd_to_inr(usd_amount)
        return f"${usd_amount:.2f} USD = INR {inr_amount:.2f}"

    return "Invalid choice. Please enter 1, 2, or 3."


def main() -> None:
    """Run the interactive CLI unit and currency converter."""
    print("=== Unit & Currency Converter (Week 1 Review) ===")
    choice = input("Choose (1) km->mi, (2) C->F, (3) USD->INR: ").strip()
    try:
        output_line = run_converter(choice)
    except ValueError as error:
        print(f"Check your input: {error}")
        return
    print(output_line)


if __name__ == "__main__":
    main()
