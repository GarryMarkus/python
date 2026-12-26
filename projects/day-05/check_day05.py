"""Self-checks for Day 5 (guessing_game.py and watchlist.py)."""

import io
from contextlib import redirect_stdout
from unittest.mock import patch

from guessing_game import evaluate_guess, play_round
from watchlist import add_title, filter_titles, format_watchlist, remove_at, sort_titles

assert evaluate_guess(25, 50) == "low"
assert evaluate_guess(75, 50) == "high"
assert evaluate_guess(50, 50) == "correct"

buffer = io.StringIO()
with patch("builtins.input", side_effect=["bad", "200", "50", "75", "63"]):
    with redirect_stdout(buffer):
        won = play_round(63)
assert won is True
assert "You got 63 in 3 tries!" in buffer.getvalue()

items = []
add_title(items, "  Dune  ")
add_title(items, "Arrival")
sort_titles(items)
assert items == ["Arrival", "Dune"]
assert filter_titles(items, "dune") == ["Dune"]
assert format_watchlist(items) == "1. Arrival\n2. Dune"
assert remove_at(items, 1) == "Arrival"
assert items == ["Dune"]

print("All Day 5 checks passed.")
