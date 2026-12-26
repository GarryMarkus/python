"""Day 9 pytest suite: tests for Day 4 Calculator/Converter and Day 8 JSON store.

Run with:
    pip install pytest
    pytest projects/day-09/test_helpers.py -v
"""

from pathlib import Path
import sys
import pytest

# Let Python find the scripts inside projects/day-04 and projects/day-08
PROJECTS_ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(PROJECTS_ROOT / "day-04"))
sys.path.insert(0, str(PROJECTS_ROOT / "day-08"))

from calculator_refactored import calculate, split_bill
from expense_tracker import add_expense, load_records, total_spent
from unit_currency_converter import celsius_to_fahrenheit, km_to_miles, usd_to_inr


def test_calculate_operations():
    assert calculate(10, "+", 5) == 15
    assert calculate(10, "-", 3) == 7
    assert calculate(7, "//", 2) == 3
    assert calculate(2, "**", 3) == 8


def test_calculate_errors():
    with pytest.raises(ZeroDivisionError):
        calculate(10, "/", 0)
    with pytest.raises(ValueError):
        calculate(10, "?", 2)


def test_split_bill():
    assert split_bill(100, 15, 2) == (15.0, 115.0, 57.5)
    with pytest.raises(ValueError):
        split_bill(100, 15, 0)


def test_converter_helpers():
    assert km_to_miles(10) == 6.21
    assert celsius_to_fahrenheit(0) == 32.0
    assert celsius_to_fahrenheit(100) == 212.0
    assert usd_to_inr(10) == 835.0
    with pytest.raises(ValueError):
        usd_to_inr(10, rate=0)


def test_expense_persistence_with_tmp_path(tmp_path):
    store = tmp_path / "expenses.json"
    add_expense("Pen", 2.5, "study", store)
    add_expense("Tea", 3.0, "food", store)
    assert len(load_records(store)) == 2
    assert total_spent(store) == 5.5
