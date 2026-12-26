"""Day 3 Lab 1: Grade Evaluator."""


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
    if grade == "F":
        status = "Needs Retry"
    else:
        status = "Pass"
    return f"Score {score} -> Grade {grade} ({status})"


def main():
    print("=== Grade Evaluator ===")
    raw = input("Enter score (0-100): ").strip()
    print(grade_status(float(raw)))


if __name__ == "__main__":
    main()
