"""Build a greeting from a name, a time of day and an optional goal."""

DEFAULT_NAME = "Friend"


def first_name(raw_name: str) -> str:
    """Return the first word in title case or a friendly fallback."""
    words = raw_name.split()
    return words[0].title() if words else DEFAULT_NAME


def greet(name: str, period: str = "", goal: str = "") -> str:
    """Return a greeting with an optional second line for today's goal."""
    time = period.strip().lower()
    if time in ("morning", "afternoon", "evening"):
        opening = f"Good {time}"
    else:
        opening = "Hello"

    message = f"{opening}, {first_name(name)}!"
    if goal.strip():
        message += f"\nToday's goal: {goal.strip()}"
    return message


def main() -> None:
    """Read the answers and print the finished greeting once."""
    name = input("Name: ")
    period = input("Time (morning, afternoon, evening): ")
    goal = input("Goal (optional): ")
    print(greet(name, period, goal))


if __name__ == "__main__":
    main()
