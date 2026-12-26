"""Day 5 Lab 1: Number Guessing Game (while loop, break, continue)."""

import random

MAX_ATTEMPTS = 7


def evaluate_guess(guess, secret):
    if guess < secret:
        return "low"
    if guess > secret:
        return "high"
    return "correct"


def play_round(secret, max_attempts=MAX_ATTEMPTS):
    attempts = 0
    while attempts < max_attempts:
        raw = input(f"Guess {attempts + 1}/{max_attempts} (1-100): ").strip()
        if not raw.isdigit():
            print("Skipped: enter a whole number.")
            continue

        guess = int(raw)
        if not (1 <= guess <= 100):
            print("Skipped: enter a number from 1 to 100.")
            continue

        attempts += 1
        result = evaluate_guess(guess, secret)
        if result == "correct":
            print(f"You got {secret} in {attempts} tries!")
            return True

        left = max_attempts - attempts
        if left > 0:
            if result == "low":
                print(f"Too low! {left} left.")
            else:
                print(f"Too high! {left} left.")

    print(f"Out of attempts! The secret was {secret}.")
    return False


def main():
    print("=== Number Guessing Game ===")
    while True:
        secret = random.randint(1, 100)
        play_round(secret)
        again = input("Play again? (y/n): ").strip().lower()
        if again != "y":
            print("Thanks for playing!")
            break


if __name__ == "__main__":
    main()
