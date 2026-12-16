"""
Day 2 Project 2: Split & Tip Calculator
Concepts used: float(), int(), input(), arithmetic, round(), :.2f formatting
"""

print("=== Split & Tip Calculator ===")

bill = float(input("Total bill amount ($): ").strip().replace("$", ""))
tip_percent = float(input("Tip percentage (e.g. 15): ").strip().replace("%", ""))
people = int(input("How many people are splitting? "))

if people <= 0:
    print("Number of people must be at least 1.")
else:
    tip_amount = bill * (tip_percent / 100)
    total_bill = bill + tip_amount
    per_person = round(total_bill / people, 2)

    print("\n" + "=" * 38)
    print(f"Subtotal      : ${bill:.2f}")
    print(f"Tip ({tip_percent:g}%)     : ${tip_amount:.2f}")
    print(f"Total Bill    : ${total_bill:.2f}")
    print(f"Each Person   : ${per_person:.2f} (split by {people})")
    print("=" * 38)
