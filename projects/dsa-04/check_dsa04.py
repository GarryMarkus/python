"""Self-checks for DSA 04 (horseshoe, boy_or_girl, contains_duplicate, two_sum_recall)."""

from boy_or_girl import classify_username
from contains_duplicate import contains_duplicate
from horseshoe import horseshoes_to_buy
from two_sum_recall import two_sum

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

assert two_sum([2, 7, 11, 15], 9) == [0, 1]
assert two_sum([3, 2, 4], 6) == [1, 2]
assert two_sum([3, 3], 6) == [0, 1]
assert two_sum([1, 2], 9) == []

print("All DSA 04 checks passed.")
