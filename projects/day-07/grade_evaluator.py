"""Day 7 Lab 01: Grade Evaluator using chained comparisons and elif order.

Validates numeric scores in [0, 100], maps each band with ordered if/elif
branches, and keeps all interactive prompts isolated inside main().
"""


def letter_grade(score: float) -> str:
    """Return the letter grade (A-F) for a score between 0 and 100.

    >>> letter_grade(95)
    'A'
    >>> letter_grade(89.9)
    'B'
    >>> letter_grade(60)
    'D'
    >>> letter_grade(42)
    'F'
    """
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


def grade_status(score: float) -> str:
    """Return a summary line combining letter grade and pass/fail status.

    >>> grade_status(72.5)
    'Score 72.5 -> Grade C (Pass)'
    >>> grade_status(59.9)
    'Score 59.9 -> Grade F (Needs Retry)'
    """
    grade = letter_grade(score)
    status = "Pass" if grade != "F" else "Needs Retry"
    return f"Score {score} -> Grade {grade} ({status})"


def main() -> None:
    """Read a numeric score from the terminal and print its evaluation."""
    print("=== Grade Evaluator (Day 7) ===")
    raw = input("Enter score (0-100): ").strip()
    try:
        score = float(raw)
        print(grade_status(score))
    except ValueError as error:
        print(f"Check your input: {error}")


if __name__ == "__main__":
    main()
