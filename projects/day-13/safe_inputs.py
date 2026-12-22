"""Day 13 Python Lab: Hardening earlier scripts with try / except / else / finally.

Shows narrow exception handling (ValueError, ZeroDivisionError), keeping only
the risky line inside try, running follow-up logic in else, and running cleanup
or audit steps in finally.
"""

from collections.abc import Callable


def safe_divide(
    left_text: str,
    right_text: str,
    audit_log: list[str] | None = None,
) -> tuple[float | None, str]:
    """Parse two strings and divide safely using try/except/else/finally."""
    try:
        numerator = float(left_text.strip())
        denominator = float(right_text.strip())
        quotient = numerator / denominator
    except ValueError:
        result = (None, "Error: enter valid numbers (ValueError).")
    except ZeroDivisionError:
        result = (None, "Error: cannot divide by zero (ZeroDivisionError).")
    else:
        rounded = round(quotient, 4)
        result = (rounded, f"OK: {numerator:g} / {denominator:g} = {rounded}")
    finally:
        if audit_log is not None:
            audit_log.append(f"Attempted: {left_text!r} / {right_text!r}")
    return result


def hardened_split_bill(bill_text: str, people_text: str) -> str:
    """Split a dollar bill evenly while catching bad input and zero diners."""
    try:
        cleaned = bill_text.strip().removeprefix("$").strip()
        bill = float(cleaned)
        people = int(people_text.strip())
        if bill < 0 or people < 0:
            raise ValueError("Bill and people must be nonnegative.")
        share = bill / people
    except ValueError as error:
        return f"Invalid input: {error}"
    except ZeroDivisionError:
        return "Invalid input: need at least 1 person to split the bill."
    else:
        return f"${bill:.2f} / {people} = ${share:.2f} each"


def prompt_positive_int(
    prompt: str,
    *,
    read_input: Callable[[str], str] = input,
    write_output: Callable[[str], None] = print,
) -> int:
    """Keep asking until the user enters an integer >= 1."""
    while True:
        raw = read_input(prompt)
        try:
            value = int(raw.strip())
            if value < 1:
                raise ValueError("Enter a whole number >= 1.")
        except ValueError as error:
            write_output(f"Try again: {error}")
        else:
            return value


def main() -> None:
    """Run sample hardened conversions and divisions."""
    log: list[str] = []
    print("=== Hardened Input & Error Handling (Day 13) ===")
    for left, right in [("100", "4"), ("100", "0"), ("abc", "2")]:
        _, message = safe_divide(left, right, audit_log=log)
        print(message)
    print(f"Audit entries recorded via finally: {len(log)}")
    print(hardened_split_bill("$45.00", "3"))
    print(hardened_split_bill("$45.00", "0"))
    print(hardened_split_bill("oops", "3"))


if __name__ == "__main__":
    main()
