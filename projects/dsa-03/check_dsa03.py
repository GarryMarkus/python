"""Self-checks for DSA 03 (word_case.py and two_sum.py)."""

import doctest

import two_sum
import word_case
from two_sum import two_sum as solve_two_sum
from two_sum import two_sum_brute
from word_case import normalize_word_case

for module in (word_case, two_sum):
    result = doctest.testmod(module)
    assert result.failed == 0, f"Doctest failed in {module.__name__}"

assert normalize_word_case("HoUse") == "house"
assert normalize_word_case("ViP") == "VIP"
assert normalize_word_case("maTRIx") == "matrix"
assert normalize_word_case("ABcd") == "abcd"

for nums, target, expected in [
    ([2, 7, 11, 15], 9, [0, 1]),
    ([3, 2, 4], 6, [1, 2]),
    ([3, 3], 6, [0, 1]),
    ([-3, 4, 3, 90], 0, [0, 2]),
    ([1, 2, 3], 99, []),
]:
    assert two_sum_brute(nums, target) == expected
    assert solve_two_sum(nums, target) == expected

print("All DSA 03 checks passed.")
