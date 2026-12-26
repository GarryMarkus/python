"""Self-checks for Day 3 (grade_evaluator.py and parity_leap_checker.py)."""

from grade_evaluator import grade_status, letter_grade
from parity_leap_checker import describe_number, is_even, is_leap_year

assert letter_grade(95) == "A"
assert letter_grade(89.9) == "B"
assert letter_grade(70) == "C"
assert letter_grade(60) == "D"
assert letter_grade(42) == "F"
assert grade_status(72.5) == "Score 72.5 -> Grade C (Pass)"
assert grade_status(59.9) == "Score 59.9 -> Grade F (Needs Retry)"

try:
    letter_grade(105)
except ValueError:
    pass
else:
    raise AssertionError("letter_grade accepted out-of-range score")

assert is_even(42) is True
assert is_even(-7) is False
assert is_leap_year(2000) is True
assert is_leap_year(1900) is False
assert is_leap_year(2024) is True
assert is_leap_year(2025) is False
assert describe_number(0) == "0 is even and zero."
assert describe_number(-5) == "-5 is odd and negative."

print("All Day 3 checks passed.")
