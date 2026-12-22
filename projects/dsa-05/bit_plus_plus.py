"""DSA 05 (Sun 2026-12-27): CF 282A - Bit++ (800).

Light simulation paired with safe error handling:
Start x = 0; apply each statement ('++X', 'X++', '--X', 'X--'), and raise
a clear ValueError on unexpected commands instead of silently ignoring bugs.
"""


def execute_statements(statements: list[str]) -> int:
    """Simulate Bit++ operations and return the final value of x.

    >>> execute_statements(["++X", "X++", "--X"])
    1
    >>> execute_statements(["X++", "--X"])
    0
    """
    x = 0
    for raw in statements:
        cmd = raw.strip()
        if cmd in ("++X", "X++"):
            x += 1
        elif cmd in ("--X", "X--"):
            x -= 1
        else:
            raise ValueError(f"Unsupported statement: {raw!r}")
    return x


def main() -> None:
    """Run sample Bit++ programs and demonstrate safe ValueError handling."""
    print("=== Bit++ Simulation (CF 282A) ===")
    print(f"['++X', 'X++', '--X'] -> {execute_statements(['++X', 'X++', '--X'])}")
    try:
        execute_statements(["X++", "BAD"])
    except ValueError as error:
        print(f"Caught invalid op cleanly: {error}")


if __name__ == "__main__":
    main()
