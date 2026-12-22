"""Run with Python to verify guessing_game.py and its embedded doctests."""

import doctest

import guessing_game
from guessing_game import evaluate_guess, format_hint, parse_guess, play_round

result = doctest.testmod(guessing_game)
assert result.failed == 0, "Doctest failed in guessing_game.py"

assert parse_guess("1") == 1
assert parse_guess("  100 ") == 100
assert evaluate_guess(10, 50) == "low"
assert evaluate_guess(90, 50) == "high"
assert evaluate_guess(50, 50) == "correct"
assert format_hint("low", 1) == "Too low! 1 attempt left."
assert format_hint("high", 3) == "Too high! 3 attempts left."

for bad in ("abc", "", "0", "101", "12.5"):
    try:
        parse_guess(bad)
    except ValueError:
        pass
    else:
        raise AssertionError(f"parse_guess accepted {bad!r}")


def simulate_round(
    secret: int,
    inputs: list[str],
    *,
    max_attempts: int = 7,
) -> tuple[bool, list[str]]:
    """Run play_round with scripted answers and capture printed lines."""
    answers = iter(inputs)
    log: list[str] = []
    won = play_round(
        secret,
        max_attempts=max_attempts,
        read_input=lambda _prompt: next(answers),
        write_output=log.append,
    )
    return won, log


# Invalid guesses trigger continue and do NOT consume an attempt
won, log = simulate_round(50, ["nope", "150", "25", "75", "50"])
assert won is True
assert sum(line.startswith("Skipped:") for line in log) == 2
assert any("in 3 tries!" in line for line in log)

# Win on the very last allowed attempt
won, log = simulate_round(7, ["1", "2", "3", "4", "5", "6", "7"])
assert won is True
assert any("in 7 tries!" in line for line in log)

# Lose when attempt counter reaches max_attempts
won, log = simulate_round(99, ["10", "20", "30", "40", "50", "60", "70"])
assert won is False
assert any("Out of attempts! The secret number was 99." in line for line in log)

print("All Day 8 checks passed.")
