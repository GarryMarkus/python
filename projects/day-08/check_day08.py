"""Self-checks for Day 8 (expense_tracker.py and csv_demo.py)."""

from pathlib import Path
import tempfile

from csv_demo import read_rows_csv, write_rows_csv
from expense_tracker import add_expense, load_records, total_spent

with tempfile.TemporaryDirectory() as tmp:
    tmp_dir = Path(tmp)
    store = tmp_dir / "expenses.json"
    assert load_records(store) == []

    # Corrupt JSON should recover cleanly to []
    store.write_text("{broken json", encoding="utf-8")
    assert load_records(store) == []

    store.unlink()
    add_expense("Coffee", 4.5, "Food", store)
    add_expense("Book", 15.25, "Study", store)
    assert len(load_records(store)) == 2
    assert total_spent(store) == 19.75

    csv_file = tmp_dir / "items.csv"
    write_rows_csv(csv_file, [{"title": "Tea, Lemon", "category": "food", "amount": "3.50"}])
    rows = read_rows_csv(csv_file)
    assert rows[0]["title"] == "Tea, Lemon"

print("All Day 8 checks passed.")
