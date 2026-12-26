"""Day 2 Lab 1: Interactive Calculator."""

print("=== Interactive Calculator ===")

num1 = float(input("Enter first number: "))
op = input("Operator (+, -, *, /, //, %, **): ").strip()
num2 = float(input("Enter second number: "))

if op == "+":
    print(f"{num1} + {num2} = {round(num1 + num2, 4)}")
elif op == "-":
    print(f"{num1} - {num2} = {round(num1 - num2, 4)}")
elif op == "*":
    print(f"{num1} * {num2} = {round(num1 * num2, 4)}")
elif op == "/":
    if num2 == 0:
        print("Error: cannot divide by 0.")
    else:
        print(f"{num1} / {num2} = {round(num1 / num2, 4)}")
elif op == "//":
    if num2 == 0:
        print("Error: cannot divide by 0.")
    else:
        print(f"{num1} // {num2} = {round(num1 // num2, 4)}")
elif op == "%":
    if num2 == 0:
        print("Error: cannot use modulo with 0.")
    else:
        print(f"{num1} % {num2} = {round(num1 % num2, 4)}")
elif op == "**":
    print(f"{num1} ** {num2} = {round(num1 ** num2, 4)}")
else:
    print(f"Unknown operator: {op}")
