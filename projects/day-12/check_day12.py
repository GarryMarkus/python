"""Run with Python to verify Day 12 sets/tuples and all 4 blind-recall solutions."""

import doctest

import blind_recall_dsa
import sets_and_tuples
from blind_recall_dsa import (
    contains_duplicate,
    group_anagrams,
    is_anagram,
    two_sum,
)
from sets_and_tuples import compare_sets, split_first_and_rest, unpack_record

for module in (sets_and_tuples, blind_recall_dsa):
    result = doctest.testmod(module)
    assert result.failed == 0, f"Doctest failed in {module.__name__}"

# Sets & tuples checks
ops = compare_sets({"a", "b", "c"}, {"b", "c", "d"})
assert ops["union"] == {"a", "b", "c", "d"}
assert ops["intersection"] == {"b", "c"}
assert ops["only_first"] == {"a"}
assert ops["either_only"] == {"a", "d"}
assert unpack_record(("Ada", 1815, "London", "Math")) == "Ada (1815) -> London, Math"
assert split_first_and_rest((1, 2, 3)) == (1, [2, 3])
try:
    split_first_and_rest(())
except ValueError:
    pass
else:
    raise AssertionError("split_first_and_rest accepted empty tuple")

# All 4 blind-recall DSA checks
assert contains_duplicate([]) is False
assert contains_duplicate([1, 2, 3, 1]) is True
assert is_anagram("aacc", "ccac") is False
assert is_anagram("listen", "silent") is True
assert two_sum([3, 2, 4], 6) == [1, 2]
assert two_sum([1, 2], 9) == []
grouped = sorted(sorted(g) for g in group_anagrams(["eat", "tea", "tan", "bat"]))
assert grouped == [["bat"], ["eat", "tea"], ["tan"]]

print("All Day 12 checks passed.")
