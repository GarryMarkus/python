"""Day 8 Lab 01: Persistent JSON Expense & Bookmark Helper."""

import json
from pathlib import Path

DEFAULT_STORE = Path(__file__).parent / "expenses.json"


def load_records(path=DEFAULT_STORE):
    store = Path(path)
    if not store.exists():
        return []
    try:
        with open(store, "r", encoding="utf-8") as file:
            data = json.load(file)
            return data if isinstance(data, list) else []
    except json.JSONDecodeError:
        return []


def save_records(records, path=DEFAULT_STORE):
    store = Path(path)
    store.parent.mkdir(parents=True, exist_ok=True)
    with open(store, "w", encoding="utf-8") as file:
        json.dump(records, file, indent=2)


def add_expense(title, amount, category="general", path=DEFAULT_STORE):
    clean_title = title.strip()
    if not clean_title:
        raise ValueError("Title cannot be blank.")
    if amount <= 0:
        raise ValueError("Amount must be greater than zero.")
    records = load_records(path)
    record = {
        "id": len(records) + 1,
        "title": clean_title,
        "amount": round(float(amount), 2),
        "category": category.strip().lower() or "general",
    }
    records.append(record)
    save_records(records, path)
    return record


def total_spent(path=DEFAULT_STORE):
    return round(sum(item["amount"] for item in load_records(path)), 2)


def main():
    print("=== JSON Expense Helper (Day 8) ===")
    import tempfile
    with tempfile.TemporaryDirectory() as tmp:
        demo = Path(tmp) / "expenses.json"
        add_expense("Coffee", 4.5, "food", demo)
        add_expense("Python Book", 24.99, "study", demo)
        print("Records:", load_records(demo))
        print(f"Total  : ${total_spent(demo):.2f}")


if __name__ == "__main__":
    main()
