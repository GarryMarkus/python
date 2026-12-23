# CF 282A - Bit++ (800)
def execute_statements(statements):
    x = 0
    for cmd in statements:
        cmd = cmd.strip()
        if cmd == "++X" or cmd == "X++":
            x += 1
        elif cmd == "--X" or cmd == "X--":
            x -= 1
        else:
            raise ValueError(f"Unsupported statement: {cmd}")
    return x


if __name__ == "__main__":
    print(execute_statements(["++X", "X++", "--X"]))  # 1
    try:
        execute_statements(["X++", "BAD"])
    except ValueError as err:
        print("Error:", err)
