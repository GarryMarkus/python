"""Day 4 Lab 3: Day 2 calculator refactored into pure typed functions."""


def calculate(num1: float, op: str, num2: float) -> float:
    """Calculate a simple math expression and return the rounded answer."""
    if op == "+":
        return round(num1 + num2, 4)
    if op == "-":
        return round(num1 - num2, 4)
    if op == "*":
        return round(num1 * num2, 4)
    if op == "/":
        if num2 == 0:
            raise ZeroDivisionError("Cannot divide by zero.")
        return round(num1 / num2, 4)
    if op == "//":
        if num2 == 0:
            raise ZeroDivisionError("Cannot floor-divide by zero.")
        return round(num1 // num2, 4)
    if op == "%":
        if num2 == 0:
            raise ZeroDivisionError("Cannot modulo by zero.")
        return round(num1 % num2, 4)
    if op == "**":
        return round(num1 ** num2, 4)
    raise ValueError(f"Unknown operator: {op}")


def split_bill(
    bill: float,
    tip_percent: float = 15.0,
    people: int = 1,
) -> tuple[float, float, float]:
    """Return (tip_amount, total_bill, per_person) rounded to 2 decimals."""
    if bill < 0 or tip_percent < 0:
        raise ValueError("Bill and tip percentage cannot be negative.")
    if people < 1:
        raise ValueError("Number of people must be at least 1.")
    tip_amount = round(bill * (tip_percent / 100), 2)
    total_bill = round(bill + tip_amount, 2)
    per_person = round(total_bill / people, 2)
    return tip_amount, total_bill, per_person


def main() -> None:
    print("=== Calculator & Split-Tip (Refactored) ===")
    print("10 / 4 =", calculate(10, "/", 4))
    tip, total, each = split_bill(100, tip_percent=15, people=2)
    print(f"Tip: ${tip:.2f} | Total: ${total:.2f} | Each: ${each:.2f}")


if __name__ == "__main__":
    main()
