"""Self-checks for DSA 04 (Blind Recall: #217, #242, #1, #49) + doctests."""

import doctest

import blind_recall_dsa
from blind_recall_dsa import (
    contains_duplicate,
    group_anagrams,
    is_anagram,
    two_sum,
)

result = doctest.testmod(blind_recall_dsa)
assert result.failed == 0, "Doctest failed in blind_recall_dsa"

assert contains_duplicate([]) is False
assert contains_duplicate([1, 2, 3, 1]) is True
assert is_anagram("aacc", "ccac") is False
assert is_anagram("listen", "silent") is True
assert two_sum([3, 2, 4], 6) == [1, 2]
assert two_sum([1, 2], 9) == []
grouped = sorted(sorted(g) for g in group_anagrams(["eat", "tea", "tan", "bat"]))
assert grouped == [["bat"], ["eat", "tea"], ["tan"]]

print("All DSA 04 checks passed.")
