"""Day 5 Lab 01: Number Guessing Game CLI (while loop, break, continue)."""

import random

MIN_NUMBER = 1
MAX_NUMBER = 100
MAX_ATTEMPTS = 7


def evaluate_guess(guess, secret):
    if guess < secret:
        return "low"
    if guess > secret:
        return "high"
    return "correct"


def play_round(secret, max_attempts=MAX_ATTEMPTS, read_input=input, write_output=print):
    attempts = 0
    while attempts < max_attempts:
        raw = read_input(f"Guess {attempts + 1}/{max_attempts} ({MIN_NUMBER}-{MAX_NUMBER}): ")
        try:
            guess = int(raw.strip())
            if not (MIN_NUMBER <= guess <= MAX_NUMBER):
                raise ValueError(f"Enter a number from {MIN_NUMBER} to {MAX_NUMBER}.")
        except ValueError as err:
            write_output(f"Skipped: {err}")
            continue

        attempts += 1
        result = evaluate_guess(guess, secret)
        if result == "correct":
            write_output(f"You got {secret} in {attempts} tries!")
            return True

        left = max_attempts - attempts
        if left > 0:
            hint = "Too low" if result == "low" else "Too high"
            write_output(f"{hint}! {left} left.")

    write_output(f"Out of attempts! The secret was {secret}.")
    return False


def main():
    print("=== Number Guessing Game (Day 5) ===")
    while True:
        play_round(random.randint(MIN_NUMBER, MAX_NUMBER))
        again = input("Play again? (y/n): ").strip().lower()
        if again not in ("y", "yes"):
            print("Thanks for playing!")
            break


if __name__ == "__main__":
    main()
