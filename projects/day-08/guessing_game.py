"""Day 8 Lab: Modular Number Guessing Game CLI (while + break + continue).

Demonstrates loop counters, infinite-loop guards, continue to skip invalid
input without wasting an attempt, break on an exact match, and while/else.
"""

from collections.abc import Callable
import random

MIN_NUMBER: int = 1
MAX_NUMBER: int = 100
MAX_ATTEMPTS: int = 7


def parse_guess(
    raw_text: str,
    low: int = MIN_NUMBER,
    high: int = MAX_NUMBER,
) -> int:
    """Parse raw_text into an integer guess within [low, high].

    >>> parse_guess(" 42 ")
    42
    """
    value = int(raw_text.strip())
    if not (low <= value <= high):
        raise ValueError(f"Enter a whole number from {low} to {high}.")
    return value


def evaluate_guess(guess: int, secret: int) -> str:
    """Return 'low', 'high', or 'correct' comparing guess against secret.

    >>> evaluate_guess(25, 50)
    'low'
    >>> evaluate_guess(75, 50)
    'high'
    >>> evaluate_guess(50, 50)
    'correct'
    """
    if guess < secret:
        return "low"
    if guess > secret:
        return "high"
    return "correct"


def format_hint(result: str, attempts_left: int) -> str:
    """Return a player-facing hint for a wrong guess."""
    direction = "Too low" if result == "low" else "Too high"
    word = "attempt" if attempts_left == 1 else "attempts"
    return f"{direction}! {attempts_left} {word} left."


def play_round(
    secret: int,
    *,
    max_attempts: int = MAX_ATTEMPTS,
    read_input: Callable[[str], str] = input,
    write_output: Callable[[str], None] = print,
) -> bool:
    """Play one guessing round and return True if the player wins."""
    attempts = 0
    while attempts < max_attempts:
        prompt = f"Guess {attempts + 1}/{max_attempts} ({MIN_NUMBER}-{MAX_NUMBER}): "
        raw = read_input(prompt)
        try:
            guess = parse_guess(raw)
        except ValueError as error:
            write_output(f"Skipped: {error}")
            continue

        attempts += 1
        result = evaluate_guess(guess, secret)
        if result == "correct":
            write_output(f"You got {secret} in {attempts} tries!")
            return True

        remaining = max_attempts - attempts
        if remaining > 0:
            write_output(format_hint(result, remaining))

    write_output(f"Out of attempts! The secret number was {secret}.")
    return False


def main() -> None:
    """Run the Number Guessing Game with an optional replay loop."""
    print("=== Number Guessing Game (Day 8) ===")
    while True:
        secret = random.randint(MIN_NUMBER, MAX_NUMBER)
        play_round(secret)
        again = input("Play again? (y/n): ").strip().lower()
        if again not in ("y", "yes"):
            print("Thanks for playing!")
            break


if __name__ == "__main__":
    main()
