"""Day 1 Lab 1: Name & Bio Formatter."""

print("=== Name & Bio Formatter ===")

raw_name = input("Enter your full name: ")
raw_role = input("What are you learning or doing: ")
raw_city = input("Enter your city: ")
raw_bio = input("Write a short one-line bio: ")

# Remove extra spaces and capitalize each word
clean_name = raw_name.strip().title()
clean_role = raw_role.strip().title()
clean_city = raw_city.strip().title()
clean_bio = raw_bio.strip()

# Split the name into words to grab the first name
words = clean_name.split()
first_name = words[0]
handle = "@" + clean_name.lower().replace(" ", "_")
bio_word_count = len(clean_bio.split())

print("\n" + "-" * 36)
print(f"Name       : {clean_name}")
print(f"First Name : {first_name}")
print(f"Handle     : {handle}")
print(f"Role       : {clean_role}")
print(f"Location   : {clean_city}")
print(f"Bio        : {clean_bio}")
print(f"Bio Words  : {bio_word_count}")
print("-" * 36)
