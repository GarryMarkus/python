"""Day 2 calculator refactored with pure typed functions and main()."""


def calculate(num1: float, op: str, num2: float) -> float:
    """Evaluate a binary arithmetic expression and raise clear errors."""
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
    tip_amount: float = round(bill * (tip_percent / 100), 2)
    total_bill: float = round(bill + tip_amount, 2)
    per_person: float = round(total_bill / people, 2)
    return tip_amount, total_bill, per_person


def main() -> None:
    """Run the refactored calculator and split-tip CLI."""
    print("=== Calculator & Split-Tip (Day 4 Refactored) ===")
    mode: str = input("Choose (1) Calculator, (2) Split & Tip: ").strip()
    try:
        if mode == "1":
            a = float(input("First number: ").strip())
            op = input("Operator (+, -, *, /, //, %, **): ").strip()
            b = float(input("Second number: ").strip())
            print(f"{a} {op} {b} = {calculate(a, op, b)}")
        elif mode == "2":
            bill = float(input("Bill amount ($): ").strip().replace("$", ""))
            tip = float(input("Tip % (e.g. 15): ").strip().replace("%", ""))
            people = int(input("People splitting: ").strip())
            tip_amt, total, each = split_bill(bill, tip, people)
            print(f"Tip: ${tip_amt:.2f} | Total: ${total:.2f} | Each: ${each:.2f}")
        else:
            print("Invalid choice. Enter 1 or 2.")
    except (ValueError, ZeroDivisionError) as error:
        print(f"Error: {error}")


if __name__ == "__main__":
    main()
