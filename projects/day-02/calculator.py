"""
Day 2 Project 1: Interactive Calculator
Concepts used: float(), input(), +, -, *, /, //, %, **, round(), f-strings
"""

print("=== Interactive Calculator ===")

try:
    num1 = float(input("Enter first number: "))
    op = input("Choose operator (+, -, *, /, //, %, **): ").strip()
    num2 = float(input("Enter second number: "))
except ValueError:
    raise SystemExit("Enter a number for each operand.")

if op == "+":
    result = num1 + num2
elif op == "-":
    result = num1 - num2
elif op == "*":
    result = num1 * num2
elif op == "/":
    result = "Error: cannot divide by 0" if num2 == 0 else num1 / num2
elif op == "//":
    result = "Error: cannot divide by 0" if num2 == 0 else num1 // num2
elif op == "%":
    result = "Error: cannot modulo by 0" if num2 == 0 else num1 % num2
elif op == "**":
    if num1 == 0 and num2 < 0:
        result = "Error: zero cannot have a negative exponent"
    elif num1 < 0 and not num2.is_integer():
        result = "Error: use a whole exponent for a negative base"
    else:
        try:
            result = num1 ** num2
        except OverflowError:
            result = "Error: result is too large"
else:
    result = f"Unknown operator: {op}"

print("\n" + "-" * 36)
if isinstance(result, str):
    print(result)
else:
    print(f"{num1} {op} {num2} = {round(result, 4)}")
print("-" * 36)
