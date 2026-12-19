"""Run with Python to check the two practice programs."""

from smart_greeter import greet
from split_tip_calculator import money, parse_bill, split_bill, tip_cents


assert greet("  aDA Lovelace ", " MORNING ") == "Good morning, Ada!"
assert greet("  ", "midnight") == "Hello, Friend!"
assert greet("Jo", goal="  ") == "Hello, Jo!"
assert parse_bill("$8.5") == 850
assert tip_cents(10, 15) == 2
assert money(305) == "$3.05"
assert split_bill(1150, 3) == (383, 1)
assert split_bill(1200, 3) == (400, 0)
for diners in range(1, 11):
    for total in range(101):
        base, extra = split_bill(total, diners)
        assert 0 <= extra < diners
        assert base * diners + extra == total

for function, args in [
    (parse_bill, ("8.555",)),
    (parse_bill, ("-1",)),
    (tip_cents, (100, -1)),
    (split_bill, (100, 0)),
]:
    try:
        function(*args)
    except ValueError:
        pass
    else:
        raise AssertionError(f"{function.__name__} accepted {args}")

print("All checks passed.")
