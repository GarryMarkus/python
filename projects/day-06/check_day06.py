"""Verify all three Week 1 review programs plus their doctest examples."""

import doctest

import bio_formatter
import split_tip_calculator
import unit_currency_converter
from bio_formatter import build_profile, format_card, format_handle
from split_tip_calculator import (
    format_receipt,
    money,
    parse_bill,
    split_bill,
    tip_cents,
)
from unit_currency_converter import (
    celsius_to_fahrenheit,
    km_to_miles,
    usd_to_inr,
)

# 1. Doctests embedded inside docstrings
for module in (bio_formatter, unit_currency_converter, split_tip_calculator):
    result = doctest.testmod(module)
    assert result.failed == 0, f"Doctest failed in {module.__name__}"

# 2. Name & Bio Formatter checks
assert format_handle("  aLiCe   sMiTh ") == "@alice_smith"
assert format_handle("   ") == "@learner"
assert format_handle("Straße") == "@strasse"
profile = build_profile("  ada   lovelace ", "  python dev ", " pune ", "  Hi!")
assert profile["name"] == "Ada Lovelace"
assert profile["first_name"] == "Ada"
assert profile["role"] == "Python Dev"
assert profile["city"] == "Pune"
assert profile["bio_words"] == 1
assert "@ada_lovelace" in format_card(profile)
blank_profile = build_profile("   ", "", "", "")
assert blank_profile["name"] == "Learner"
assert blank_profile["bio_words"] == 0

# 3. Unit & Currency Converter checks
assert km_to_miles(10) == 6.21
assert km_to_miles(10, factor=0.62) == 6.2
assert celsius_to_fahrenheit(0) == 32.0
assert celsius_to_fahrenheit(-40) == -40.0
assert usd_to_inr(25) == 2087.5
assert usd_to_inr(10, rate=84.25) == 842.5

# Keyword-only guard rejects accidental positional rate override
try:
    usd_to_inr(10, 85.0)  # type: ignore[misc]
except TypeError:
    pass
else:
    raise AssertionError("usd_to_inr accepted positional rate argument")

try:
    usd_to_inr(10, rate=0)
except ValueError:
    pass
else:
    raise AssertionError("usd_to_inr accepted non-positive rate")

# 4. Split & Tip Calculator checks
assert parse_bill("$8.5") == 850
assert parse_bill("  $12.05 ") == 1205
assert tip_cents(10, 15) == 2
assert tip_cents(1000, 0) == 0
assert money(305) == "$3.05"
assert split_bill(1150, 3) == (383, 1)
assert format_receipt(1000, 150, 3) == (
    "Tip: $1.50\nTotal: $11.50\n1 x $3.84\n2 x $3.83"
)

for diners in range(1, 11):
    for total in range(101):
        base, extra = split_bill(total, diners)
        assert 0 <= extra < diners
        assert base * diners + extra == total

for fn, args in [
    (parse_bill, ("8.555",)),
    (parse_bill, ("-5",)),
    (tip_cents, (100, -1)),
    (split_bill, (100, 0)),
]:
    try:
        fn(*args)
    except ValueError:
        pass
    else:
        raise AssertionError(f"{fn.__name__} accepted {args}")

print("All Day 6 checks passed.")
