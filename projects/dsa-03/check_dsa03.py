"""Self-checks for DSA 03 (#1 Two Sum + #49 Group Anagrams) + doctests."""

import doctest

import group_anagrams
import two_sum
from group_anagrams import group_anagrams as solve_group_anagrams
from group_anagrams import letter_key
from two_sum import two_sum as solve_two_sum

for module in (two_sum, group_anagrams):
    result = doctest.testmod(module)
    assert result.failed == 0, f"Doctest failed in {module.__name__}"

assert solve_two_sum([2, 7, 11, 15], 9) == [0, 1]
assert solve_two_sum([3, 2, 4], 6) == [1, 2]
assert solve_two_sum([3, 3], 6) == [0, 1]
assert solve_two_sum([-3, 4, 3, 90], 0) == [0, 2]
assert solve_two_sum([1, 2, 3], 99) == []

assert len(letter_key("abc")) == 26
assert letter_key("eat") == letter_key("ate") == letter_key("tea")
grouped = solve_group_anagrams(["eat", "tea", "tan", "ate", "nat", "bat"])
canonical = sorted(sorted(g) for g in grouped)
assert canonical == [["ate", "eat", "tea"], ["bat"], ["nat", "tan"]]
assert solve_group_anagrams([""]) == [[""]]
assert solve_group_anagrams([]) == []

print("All DSA 03 checks passed.")
