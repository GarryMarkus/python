"""
Day 3 Project 1: Unit & Currency Converter
Concepts used: def, parameters, return values, default arguments, main()
"""


def km_to_miles(km, factor=0.621371):
    """Convert kilometers to miles using the default conversion factor."""
    return round(km * factor, 2)


def celsius_to_fahrenheit(c):
    """Convert Celsius temperature to Fahrenheit."""
    return round((c * 9 / 5) + 32, 2)


def usd_to_inr(amount, rate=83.5):
    """Convert USD to INR using an optional exchange rate."""
    return round(amount * rate, 2)


def main():
    print("=== Unit & Currency Converter ===")
    choice = input("Choose (1) km->mi, (2) C->F, (3) USD->INR: ").strip()

    if choice == "1":
        km = float(input("Enter kilometers: "))
        print(f"{km} km = {km_to_miles(km)} miles")
    elif choice == "2":
        c = float(input("Enter Celsius: "))
        print(f"{c} C = {celsius_to_fahrenheit(c)} F")
    elif choice == "3":
        usd = float(input("Enter USD amount: "))
        rate_text = input("Exchange rate (press Enter for default 83.5): ").strip()
        inr = usd_to_inr(usd) if rate_text == "" else usd_to_inr(usd, float(rate_text))
        print(f"${usd:.2f} USD = INR {inr:.2f}")
    else:
        print("Invalid choice. Please enter 1, 2, or 3.")


if __name__ == "__main__":
    main()
