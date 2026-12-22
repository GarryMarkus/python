"""Self-checks for DSA 05 (#347 Top K Frequent Elements) + doctests."""

import doctest
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

import top_k_frequent as tkf


def main() -> None:
    result = doctest.testmod(tkf)
    assert result.failed == 0, "Doctest failed in top_k_frequent"
    assert tkf.top_k_frequent([1, 1, 1, 2, 2, 3], 2) == [1, 2]
    assert tkf.top_k_via_counter([1, 1, 1, 2, 2, 3], 2) == [1, 2]
    assert tkf.top_k_frequent([1], 1) == [1]
    assert tkf.top_k_frequent([-1, -1, 2, 2, 2, 3], 2) == [2, -1]
    assert tkf.top_k_frequent([], 2) == []
    assert tkf.top_k_frequent([1, 2, 2], 0) == []

    tied = tkf.top_k_frequent([4, 4, 5, 5, 6], 2)
    assert set(tied) == {4, 5}
    all_distinct = tkf.top_k_frequent([1, 2, 3], 5)
    assert set(all_distinct) == {1, 2, 3}
    print("All DSA 05 checks passed.")


if __name__ == "__main__":
    main()
