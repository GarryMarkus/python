"""Run with Python to verify Day 12 sets and tuples script + doctests."""

import doctest

import sets_and_tuples
from sets_and_tuples import compare_sets, split_first_and_rest, unpack_record

result = doctest.testmod(sets_and_tuples)
assert result.failed == 0, "Doctest failed in sets_and_tuples"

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

print("All Day 12 checks passed.")
