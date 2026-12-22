"""Self-checks for DSA 04 (horseshoe.py, boy_or_girl.py, contains_duplicate.py)."""

import doctest

import boy_or_girl
import contains_duplicate
import horseshoe
from boy_or_girl import classify_username
from contains_duplicate import contains_duplicate as has_duplicate
from horseshoe import horseshoes_to_buy

for module in (horseshoe, boy_or_girl, contains_duplicate):
    result = doctest.testmod(module)
    assert result.failed == 0, f"Doctest failed in {module.__name__}"

assert horseshoes_to_buy([1, 7, 3, 3]) == 1
assert horseshoes_to_buy([7, 7, 7, 7]) == 3
assert horseshoes_to_buy([1, 2, 3, 4]) == 0

assert classify_username("wjmzbmr") == "CHAT WITH HER!"
assert classify_username("xiaodao") == "IGNORE HIM!"
assert classify_username("sevenkplus") == "CHAT WITH HER!"

assert has_duplicate([]) is False
assert has_duplicate([42]) is False
assert has_duplicate([1, 2, 3, 4]) is False
assert has_duplicate([1, 2, 3, 1]) is True
assert has_duplicate([-5, 0, 5, -5]) is True

print("All DSA 04 checks passed.")
