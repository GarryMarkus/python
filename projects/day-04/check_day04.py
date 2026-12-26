"""Self-checks for Day 4 helpers (converter, geometry, calculator)."""

from calculator_refactored import calculate, split_bill
from geometry_helper import box_volume, circle_area, rectangle_area, triangle_area
from unit_currency_converter import celsius_to_fahrenheit, km_to_miles, usd_to_inr

assert km_to_miles(10) == 6.21
assert celsius_to_fahrenheit(100) == 212.0
assert usd_to_inr(10) == 835.0
assert usd_to_inr(10, 85.0) == 850.0

assert rectangle_area(4, 5) == 20.0
assert circle_area(2) == 12.57
assert triangle_area(6, 4) == 12.0
assert box_volume(2, 3) == 6.0

assert calculate(10, "+", 5) == 15
assert calculate(7, "//", 2) == 3
assert calculate(2, "**", 3) == 8
assert split_bill(100, 15, 2) == (15.0, 115.0, 57.5)

try:
    calculate(5, "/", 0)
except ZeroDivisionError:
    pass
else:
    raise AssertionError("calculate allowed division by zero")

print("All Day 4 checks passed.")
