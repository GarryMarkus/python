"""Run with Python to verify both Day 7 branching scripts and doctests."""

import doctest

import grade_evaluator
import parity_leap_checker
from grade_evaluator import grade_status, letter_grade
from parity_leap_checker import (
    describe_number,
    describe_year,
    is_even,
    is_leap_year,
)

for module in (grade_evaluator, parity_leap_checker):
    result = doctest.testmod(module)
    assert result.failed == 0, f"Doctest failed in {module.__name__}"

# Grade boundary checks
for score, expected in [
    (100, "A"),
    (90, "A"),
    (89.9, "B"),
    (80, "B"),
    (79.9, "C"),
    (70, "C"),
    (69.9, "D"),
    (60, "D"),
    (59.9, "F"),
    (0, "F"),
]:
    assert letter_grade(score) == expected, f"Expected {expected} for {score}"

assert grade_status(90) == "Score 90 -> Grade A (Pass)"
assert grade_status(55) == "Score 55 -> Grade F (Needs Retry)"

# Parity & sign checks
assert is_even(0) is True
assert is_even(-4) is True
assert is_even(-3) is False
assert describe_number(12) == "12 is even and positive."
assert describe_number(0) == "0 is even and zero."
assert describe_number(-5) == "-5 is odd and negative."

# Leap-year rule checks (400 / 100 / 4 / other)
for year, expected in [
    (2000, True),
    (2400, True),
    (1900, False),
    (2100, False),
    (2024, True),
    (2025, False),
    (1, False),
]:
    assert is_leap_year(year) is expected, f"Wrong leap result for {year}"

assert "366 days" in describe_year(2024)
assert "365 days" in describe_year(1900)

# Invalid input guards
for fn, bad in [
    (letter_grade, -0.1),
    (letter_grade, 100.1),
    (is_leap_year, 0),
    (is_leap_year, -2024),
]:
    try:
        fn(bad)
    except ValueError:
        pass
    else:
        raise AssertionError(f"{fn.__name__} accepted {bad}")

print("All Day 7 checks passed.")
