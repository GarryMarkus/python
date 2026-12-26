"""Stdlib runner verifying Day 4 & Day 8 helpers (mirrors pytest suite)."""

from pathlib import Path
import sys
import tempfile

PROJECTS_ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(PROJECTS_ROOT / "day-04"))
sys.path.insert(0, str(PROJECTS_ROOT / "day-08"))

from calculator_refactored import calculate, split_bill
from expense_tracker import add_expense, load_records, total_spent
from unit_currency_converter import celsius_to_fahrenheit, km_to_miles, usd_to_inr

assert calculate(10, "+", 5) == 15
assert calculate(7, "//", 2) == 3
assert split_bill(100, 15, 2) == (15.0, 115.0, 57.5)
assert km_to_miles(10) == 6.21
assert celsius_to_fahrenheit(100) == 212.0
assert usd_to_inr(10) == 835.0

for fn in (
    lambda: calculate(10, "/", 0),
    lambda: calculate(10, "?", 2),
    lambda: split_bill(100, 15, 0),
    lambda: usd_to_inr(10, rate=0),
):
    try:
        fn()
    except (ZeroDivisionError, ValueError):
        pass
    else:
        raise AssertionError("Expected exception was not raised")

with tempfile.TemporaryDirectory() as tmp:
    store = Path(tmp) / "expenses.json"
    add_expense("Pen", 2.5, "study", store)
    add_expense("Tea", 3.0, "food", store)
    assert len(load_records(store)) == 2
    assert total_spent(store) == 5.5

print("All Day 9 checks passed.")
