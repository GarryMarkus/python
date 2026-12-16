"""
Day 1 Project 1: Name & Bio Formatter
Concepts used: input(), variables, .strip(), .title(), .lower(), .split(), f-strings, print()
"""

print("=== Name & Bio Formatter ===")

raw_name = input("Enter your full name: ")
raw_role = input("What are you learning or doing (e.g. python beginner): ")
raw_city = input("Enter your city: ")
raw_bio = input("Write a short one-line bio: ")

# Clean extra spaces and fix capitalization
clean_name = raw_name.strip().title()
clean_role = raw_role.strip().title()
clean_city = raw_city.strip().title()
clean_bio = raw_bio.strip()

# Split the full name into separate words to get first name & handle
name_parts = clean_name.split()
first_name = name_parts[0] if name_parts else "Learner"
handle = "@" + "_".join(clean_name.lower().split()) if name_parts else "@learner"
bio_word_count = len(clean_bio.split())

print("\n" + "-" * 40)
print(f"Name       : {clean_name}")
print(f"First Name : {first_name}")
print(f"Handle     : {handle}")
print(f"Role       : {clean_role}")
print(f"Location   : {clean_city}")
print(f"Bio        : {clean_bio}")
print(f"Bio Words  : {bio_word_count}")
print("-" * 40)
