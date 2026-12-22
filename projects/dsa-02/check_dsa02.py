"""Self-checks for DSA 02 (team.py and next_round.py)."""

import doctest

import next_round
import team
from next_round import count_advancing
from team import count_solvable_problems

for module in (team, next_round):
    result = doctest.testmod(module)
    assert result.failed == 0, f"Doctest failed in {module.__name__}"

assert count_solvable_problems([[1, 1, 0], [1, 1, 1], [1, 0, 0]]) == 2
assert count_solvable_problems([[1, 0, 0], [0, 1, 1]]) == 1
assert count_solvable_problems([]) == 0

assert count_advancing([10, 9, 8, 7, 7, 7, 5, 5], 5) == 6
assert count_advancing([0, 0, 0, 0], 2) == 0
assert count_advancing([5, 4, 0, 0], 3) == 2

try:
    count_advancing([10, 9], 3)
except ValueError:
    pass
else:
    raise AssertionError("count_advancing accepted out-of-range k")

print("All DSA 02 checks passed.")
