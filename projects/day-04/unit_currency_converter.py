"""Day 4 Lab 1: Unit and currency converter with typed functions."""

KM_TO_MILES_FACTOR: float = 0.621371
DEFAULT_USD_TO_INR: float = 83.5


def km_to_miles(kilometers: float, factor: float = KM_TO_MILES_FACTOR) -> float:
    """Convert kilometers to miles rounded to 2 decimals."""
    return round(kilometers * factor, 2)


def celsius_to_fahrenheit(celsius: float) -> float:
    """Convert Celsius to Fahrenheit rounded to 2 decimals."""
    return round((celsius * 9 / 5) + 32, 2)


def usd_to_inr(amount: float, rate: float = DEFAULT_USD_TO_INR) -> float:
    """Convert USD to INR using the given or default rate."""
    if rate <= 0:
        raise ValueError("Exchange rate must be greater than zero.")
    return round(amount * rate, 2)


def main() -> None:
    print("=== Unit & Currency Converter ===")
    print("10 km   =", km_to_miles(10), "miles")
    print("100 C   =", celsius_to_fahrenheit(100), "F")
    print("$25 USD = INR", usd_to_inr(25))


if __name__ == "__main__":
    main()
