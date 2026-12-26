"""Day 8 Lab 02: Safe CSV Read/Write with DictWriter and DictReader."""

import csv
from pathlib import Path
import tempfile


def write_rows_csv(path, rows):
    target = Path(path)
    target.parent.mkdir(parents=True, exist_ok=True)
    with open(target, "w", newline="", encoding="utf-8") as file:
        writer = csv.DictWriter(file, fieldnames=["title", "category", "amount"])
        writer.writeheader()
        writer.writerows(rows)


def read_rows_csv(path):
    with open(Path(path), "r", newline="", encoding="utf-8") as file:
        return list(csv.DictReader(file))


def main():
    rows = [
        {"title": "Tea, Lemon", "category": "food", "amount": "3.50"},
        {"title": "Notebook", "category": "study", "amount": "8.00"},
    ]
    with tempfile.TemporaryDirectory() as tmp:
        csv_file = Path(tmp) / "items.csv"
        write_rows_csv(csv_file, rows)
        loaded = read_rows_csv(csv_file)
        for row in loaded:
            print(f"{row['title']} ({row['category']}) -> ${row['amount']}")


if __name__ == "__main__":
    main()
