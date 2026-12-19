"""Geometry helper with clean scope, type hints, docstrings, and PEP 8.

Pure calculation helpers accept typed dimensions and return float results
without touching global state. All CLI interaction is isolated inside main().
"""

PI: float = 3.14159
DEFAULT_HEIGHT: float = 1.0


def rectangle_area(width: float, height: float) -> float:
    """Return the area of a rectangle rounded to 2 decimal places."""
    return round(width * height, 2)


def circle_area(radius: float, pi: float = PI) -> float:
    """Return the area of a circle using pi rounded to 2 decimal places."""
    return round(pi * (radius ** 2), 2)


def triangle_area(base: float, height: float = DEFAULT_HEIGHT) -> float:
    """Return the area of a triangle given base and optional height."""
    return round(0.5 * base * height, 2)


def box_volume(
    length: float,
    width: float,
    height: float = DEFAULT_HEIGHT,
) -> float:
    """Return the volume of a 3D box using an optional default height."""
    return round(length * width * height, 2)


def read_float(prompt: str) -> float:
    """Prompt the user and return the input parsed as a float."""
    raw_value: str = input(prompt).strip()
    return float(raw_value)


def calculate_shape(shape: str) -> str:
    """Collect local dimensions for the chosen shape and format its output."""
    if shape == "rectangle":
        width: float = read_float("Width: ")
        height: float = read_float("Height: ")
        return f"Rectangle area = {rectangle_area(width, height)}"

    if shape == "circle":
        radius: float = read_float("Radius: ")
        return f"Circle area = {circle_area(radius)}"

    if shape == "triangle":
        base: float = read_float("Base: ")
        height = read_float("Height: ")
        return f"Triangle area = {triangle_area(base, height)}"

    if shape == "box":
        length: float = read_float("Length: ")
        width = read_float("Width: ")
        height_prompt: str = (
            f"Height (press Enter for default {DEFAULT_HEIGHT}): "
        )
        height_text: str = input(height_prompt).strip()
        volume: float = (
            box_volume(length, width)
            if height_text == ""
            else box_volume(length, width, float(height_text))
        )
        return f"Box volume = {volume}"

    return "Unknown shape. Choose rectangle, circle, triangle, or box."


def main() -> None:
    """Run the interactive CLI geometry helper."""
    print("=== Geometry Helper (Day 4 Refactored) ===")
    prompt: str = "Shape (rectangle / circle / triangle / box): "
    shape: str = input(prompt).strip().lower()
    try:
        result_message: str = calculate_shape(shape)
    except ValueError:
        print("Enter a valid number.")
        return
    print(result_message)


if __name__ == "__main__":
    main()
