"""Run with Python to verify Day 10 Watchlist helper + doctests."""

import doctest

import watchlist
from watchlist import (
    add_title,
    filter_titles,
    format_watchlist,
    remove_at,
    sort_titles,
)

result = doctest.testmod(watchlist)
assert result.failed == 0, "Doctest failed in watchlist"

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

print("All Day 10 checks passed.")
