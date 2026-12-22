"""Run with Python to verify Day 9 palindrome and #217 scripts + doctests."""

import doctest

import contains_duplicate
import palindrome_checker
from contains_duplicate import (
    compare_step_counts,
    contains_duplicate_brute,
    contains_duplicate_set,
)
from palindrome_checker import (
    is_palindrome_loop,
    is_palindrome_slice,
    normalize_text,
)

for module in (palindrome_checker, contains_duplicate):
    result = doctest.testmod(module)
    assert result.failed == 0, f"Doctest failed in {module.__name__}"

# Palindrome checks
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

# LeetCode #217 checks
cases = [
    ([], False),
    ([42], False),
    ([1, 2, 3, 4], False),
    ([1, 2, 3, 1], True),
    ([1, 1, 1, 3, 3, 4, 3, 2, 4, 2], True),
    ([-5, 0, 5, -5], True),
]
for nums, expected in cases:
    assert contains_duplicate_brute(nums) is expected, nums
    assert contains_duplicate_set(nums) is expected, nums

brute_100, set_100 = compare_step_counts(100)
assert brute_100 == 4950
assert set_100 == 100
assert set_100 < brute_100

print("All Day 9 checks passed.")
