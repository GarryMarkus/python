"""Unit and currency converter with scope isolation, type hints, and PEP 8."""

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
    if rate <= 0:
        raise ValueError("Exchange rate must be greater than zero.")
    return round(amount * rate, 2)


def main() -> None:
    """Run the interactive CLI unit and currency converter."""
    print("=== Unit & Currency Converter (Day 4) ===")
    choice: str = input("Choose (1) km->mi, (2) C->F, (3) USD->INR: ").strip()
    try:
        if choice == "1":
            km = float(input("Enter kilometers: ").strip())
            print(f"{km} km = {km_to_miles(km)} miles")
        elif choice == "2":
            c = float(input("Enter Celsius: ").strip())
            print(f"{c} C = {celsius_to_fahrenheit(c)} F")
        elif choice == "3":
            usd = float(input("Enter USD amount: ").strip())
            raw_rate = input(f"Rate (Enter for {DEFAULT_USD_TO_INR}): ").strip()
            inr = usd_to_inr(usd) if raw_rate == "" else usd_to_inr(usd, float(raw_rate))
            print(f"${usd:.2f} USD = INR {inr:.2f}")
        else:
            print("Invalid choice. Enter 1, 2, or 3.")
    except ValueError as error:
        print(f"Check your input: {error}")


if __name__ == "__main__":
    main()
