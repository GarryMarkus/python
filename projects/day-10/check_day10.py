"""Run with Python to verify Watchlist, SimpleHashMap, and #242 + doctests."""

import doctest

import simple_hash_map
import valid_anagram
import watchlist
from simple_hash_map import SimpleHashMap
from valid_anagram import is_anagram, is_anagram_sorted
from watchlist import (
    add_title,
    filter_titles,
    format_watchlist,
    remove_at,
    sort_titles,
)

for module in (watchlist, simple_hash_map, valid_anagram):
    result = doctest.testmod(module)
    assert result.failed == 0, f"Doctest failed in {module.__name__}"

# 1. Watchlist checks
items: list[str] = []
assert format_watchlist(items) == "(Watchlist is empty)"
add_title(items, "  Dune ")
add_title(items, "arrival")
add_title(items, "Dune   Part Two")
sort_titles(items)
assert items == ["arrival", "Dune", "Dune Part Two"]
assert filter_titles(items, "dune") == ["Dune", "Dune Part Two"]
assert "1. arrival" in format_watchlist(items)
assert remove_at(items, 1) == "arrival"
assert len(items) == 2

for fn, args in [
    (add_title, (items, "   ")),
    (remove_at, (items, 0)),
    (remove_at, (items, 9)),
]:
    try:
        fn(*args)
    except (ValueError, IndexError):
        pass
    else:
        raise AssertionError(f"{fn.__name__} accepted {args}")

# 2. SimpleHashMap checks including forced collision ("ab" and "ba")
hm = SimpleHashMap(capacity=4)
hm.put("ab", 1)
hm.put("ba", 2)  # same ord sum -> same bucket!
assert hm._bucket_index("ab") == hm._bucket_index("ba")
assert len(hm) == 2
assert "ab" in hm and "ba" in hm
assert hm.get("ab") == 1
assert hm.get("ba") == 2
hm.put("ab", 99)  # overwrite existing colliding key
assert len(hm) == 2
assert hm.get("ab") == 99
assert hm.get("missing") is None
assert hm.delete("ab") is True
assert hm.delete("ab") is False
assert hm.get("ba") == 2
assert hm.load_factor() == 0.25

# 3. LeetCode #242 Valid Anagram checks
for s, t, expected in [
    ("anagram", "nagaram", True),
    ("rat", "car", False),
    ("aacc", "ccac", False),
    ("", "", True),
    ("ab", "a", False),
    ("listen", "silent", True),
]:
    assert is_anagram(s, t) is expected, (s, t)
    assert is_anagram_sorted(s, t) is expected, (s, t)

print("All Day 10 checks passed.")
