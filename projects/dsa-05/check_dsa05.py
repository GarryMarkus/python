"""Self-checks for DSA 05 (bit_plus_plus.py and blind_recall_dsa.py)."""

import doctest

import bit_plus_plus
import blind_recall_dsa
from bit_plus_plus import execute_statements
from blind_recall_dsa import contains_duplicate, two_sum

for module in (bit_plus_plus, blind_recall_dsa):
    result = doctest.testmod(module)
    assert result.failed == 0, f"Doctest failed in {module.__name__}"

assert execute_statements([]) == 0
assert execute_statements(["++X", "X++", "--X"]) == 1
assert execute_statements(["--X", "X--", "X--"]) == -3
assert execute_statements([" X++ ", " --X "]) == 0

try:
    execute_statements(["X++", "INVALID"])
except ValueError:
    pass
else:
    raise AssertionError("execute_statements accepted invalid command")

assert two_sum([2, 7, 11, 15], 9) == [0, 1]
assert two_sum([3, 2, 4], 6) == [1, 2]
assert two_sum([3, 3], 6) == [0, 1]
assert two_sum([1, 2], 9) == []

assert contains_duplicate([]) is False
assert contains_duplicate([1, 2, 3]) is False
assert contains_duplicate([1, 2, 3, 1]) is True

print("All DSA 05 checks passed.")
