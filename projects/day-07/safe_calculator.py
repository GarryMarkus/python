"""Day 7 Lab 01: Safe Calculator with try/except/else/finally and .txt log."""

from pathlib import Path

LOG_PATH = Path(__file__).parent / "calc_history.txt"


def safe_calculate(raw_a, op, raw_b, log_path=LOG_PATH):
    entry = ""
    try:
        a = float(raw_a)
        b = float(raw_b)
        if op == "+":
            result = round(a + b, 4)
        elif op == "-":
            result = round(a - b, 4)
        elif op == "*":
            result = round(a * b, 4)
        elif op == "/":
            result = round(a / b, 4)
        else:
            raise ValueError(f"Unknown operator: {op}")
    except ValueError as err:
        entry = f"VALUE_ERROR: {err}"
        return f"Error: {err}"
    except ZeroDivisionError:
        entry = "ZERO_DIVISION: cannot divide by zero"
        return "Error: cannot divide by zero."
    else:
        entry = f"{a} {op} {b} = {result}"
        return entry
    finally:
        if log_path is not None:
            log_path.parent.mkdir(parents=True, exist_ok=True)
            with open(log_path, "a", encoding="utf-8") as file:
                file.write(f"{entry}\n")


def main():
    print("=== Safe Calculator with History Log (Day 7) ===")
    print(safe_calculate("100", "/", "4"))
    print(safe_calculate("10", "/", "0"))
    print(safe_calculate("oops", "+", "2"))
    print(f"Saved history to {LOG_PATH.name}")


if __name__ == "__main__":
    main()
