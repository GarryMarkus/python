"""Run with Python to verify Day 9 palindrome script + doctests."""

import doctest

import palindrome_checker
from palindrome_checker import (
    is_palindrome_loop,
    is_palindrome_slice,
    normalize_text,
)

result = doctest.testmod(palindrome_checker)
assert result.failed == 0, "Doctest failed in palindrome_checker"

assert normalize_text("No 'x' in Nixon") == "noxinnixon"
for sample, expected in [
    ("racecar", True),
    ("Kayak", True),
    ("A man, a plan, a canal: Panama!", True),
    ("12321", True),
    ("", True),
    ("bicycle", False),
    ("hello world", False),
]:
    assert is_palindrome_slice(sample) is expected, sample
    assert is_palindrome_loop(sample) is expected, sample

print("All Day 9 checks passed.")
