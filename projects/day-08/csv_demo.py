"""Day 8 Lab 1: Safe CSV read and write with DictWriter and DictReader."""

import csv
from pathlib import Path


def write_rows_csv(path, rows):
    with open(path, "w", newline="", encoding="utf-8") as file:
        writer = csv.DictWriter(file, fieldnames=["title", "category", "amount"])
        writer.writeheader()
        writer.writerows(rows)


def read_rows_csv(path):
    with open(path, "r", newline="", encoding="utf-8") as file:
        return list(csv.DictReader(file))


def main():
    rows = [
        {"title": "Tea, Lemon", "category": "food", "amount": "3.50"},
        {"title": "Notebook", "category": "study", "amount": "8.00"},
    ]
    csv_file = Path(__file__).parent / "items.csv"
    write_rows_csv(csv_file, rows)
    for row in read_rows_csv(csv_file):
        print(f"{row['title']} ({row['category']}) -> ${row['amount']}")


if __name__ == "__main__":
    main()
