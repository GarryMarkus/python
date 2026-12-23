"""Self-checks for DSA 04 (horseshoe.py, boy_or_girl.py, contains_duplicate.py)."""

from boy_or_girl import classify_username
from contains_duplicate import contains_duplicate
from horseshoe import horseshoes_to_buy

assert horseshoes_to_buy([1, 7, 3, 3]) == 1
assert horseshoes_to_buy([7, 7, 7, 7]) == 3
assert horseshoes_to_buy([1, 2, 3, 4]) == 0

assert classify_username("wjmzbmr") == "CHAT WITH HER!"
assert classify_username("xiaodao") == "IGNORE HIM!"
assert classify_username("sevenkplus") == "CHAT WITH HER!"

assert contains_duplicate([]) is False
assert contains_duplicate([42]) is False
assert contains_duplicate([1, 2, 3, 4]) is False
assert contains_duplicate([1, 2, 3, 1]) is True
assert contains_duplicate([-5, 0, 5, -5]) is True

print("All DSA 04 checks passed.")
