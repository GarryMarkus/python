"""
Day 2 Project 1: Interactive Calculator
Concepts used: float(), input(), +, -, *, /, //, %, **, round(), f-strings
"""

print("=== Interactive Calculator ===")

num1 = float(input("Enter first number: "))
op = input("Choose operator (+, -, *, /, //, %, **): ").strip()
num2 = float(input("Enter second number: "))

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
    result = num1 ** num2
else:
    result = f"Unknown operator: {op}"

print("\n" + "-" * 36)
if isinstance(result, str):
    print(result)
else:
    print(f"{num1} {op} {num2} = {round(result, 4)}")
print("-" * 36)
