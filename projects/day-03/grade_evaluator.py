"""Day 3 Lab 01: Grade Evaluator using chained comparisons and elif order."""


def letter_grade(score):
    if not (0 <= score <= 100):
        raise ValueError("Score must be between 0 and 100.")
    if score >= 90:
        return "A"
    elif score >= 80:
        return "B"
    elif score >= 70:
        return "C"
    elif score >= 60:
        return "D"
    else:
        return "F"


def grade_status(score):
    grade = letter_grade(score)
    status = "Pass" if grade != "F" else "Needs Retry"
    return f"Score {score} -> Grade {grade} ({status})"


def main():
    print("=== Grade Evaluator (Day 3) ===")
    raw = input("Enter score (0-100): ").strip()
    try:
        print(grade_status(float(raw)))
    except ValueError as err:
        print(f"Check your input: {err}")


if __name__ == "__main__":
    main()
