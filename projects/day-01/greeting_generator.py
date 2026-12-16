"""
Day 1 Project 2: CLI Greeting Generator
Concepts used: input(), variables, .strip(), .lower(), .title(), .split(), f-strings, print()
"""

print("=== CLI Greeting Generator ===")

name_input = input("What is your name? ")
period_input = input("Time of day (morning / afternoon / evening): ")
goal_input = input("What is one thing you are studying today? ")

# Normalize text so messy spacing or CAPS still look neat
clean_name = name_input.strip().title()
first_name = clean_name.split()[0] if clean_name.split() else "Friend"
period = period_input.strip().lower()
clean_goal = goal_input.strip()

# Pick a greeting based on the normalized time of day
if period == "morning":
    greeting = "Good morning"
elif period == "afternoon":
    greeting = "Good afternoon"
elif period == "evening":
    greeting = "Good evening"
else:
    greeting = "Hello"

print("\n" + "=" * 44)
print(f"{greeting}, {first_name}!")
print(f"Today's focus : {clean_goal}")
print(f"Quick tip     : Keep going, {clean_name} — small steps daily!")
print("=" * 44)
