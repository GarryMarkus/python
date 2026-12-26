"""Day 1 Lab 2: CLI Greeting Generator."""

print("=== CLI Greeting Generator ===")

name_input = input("What is your name? ")
period_input = input("Time of day (morning / afternoon / evening): ")
goal_input = input("What are you studying today? ")

# Clean up spaces and letter case before printing
clean_name = name_input.strip().title()
first_name = clean_name.split()[0]
period = period_input.strip().lower()
clean_goal = goal_input.strip()

# Pick the matching greeting (you will practice if/elif/else on Day 3)
if period == "morning":
    greeting = "Good morning"
elif period == "afternoon":
    greeting = "Good afternoon"
elif period == "evening":
    greeting = "Good evening"
else:
    greeting = "Hello"

print("\n" + "=" * 40)
print(f"{greeting}, {first_name}!")
print(f"Today's focus: {clean_goal}")
print(f"Keep going, {clean_name}. Small steps daily!")
print("=" * 40)
