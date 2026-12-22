"""Self-checks for DSA 01 (#217 Contains Duplicate) + doctests."""

import doctest

import contains_duplicate
from contains_duplicate import (
    compare_step_counts,
    contains_duplicate_brute,
    contains_duplicate_set,
)

result = doctest.testmod(contains_duplicate)
assert result.failed == 0, "Doctest failed in contains_duplicate"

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

print("All DSA 01 checks passed.")
