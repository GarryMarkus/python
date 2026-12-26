"""Geometry helper with clean scope, docstrings, type hints, and PEP 8."""

PI: float = 3.14159
DEFAULT_HEIGHT: float = 1.0


def rectangle_area(width: float, height: float) -> float:
    """Return the area of a rectangle rounded to 2 decimal places."""
    if width < 0 or height < 0:
        raise ValueError("Dimensions cannot be negative.")
    return round(width * height, 2)


def circle_area(radius: float, pi: float = PI) -> float:
    """Return the area of a circle rounded to 2 decimal places."""
    if radius < 0:
        raise ValueError("Radius cannot be negative.")
    return round(pi * (radius ** 2), 2)


def triangle_area(base: float, height: float = DEFAULT_HEIGHT) -> float:
    """Return the area of a triangle given base and optional height."""
    if base < 0 or height < 0:
        raise ValueError("Dimensions cannot be negative.")
    return round(0.5 * base * height, 2)


def box_volume(
    length: float,
    width: float,
    height: float = DEFAULT_HEIGHT,
) -> float:
    """Return the volume of a 3D box using an optional default height."""
    if length < 0 or width < 0 or height < 0:
        raise ValueError("Dimensions cannot be negative.")
    return round(length * width * height, 2)


def main() -> None:
    """Run the interactive CLI geometry helper."""
    print("=== Geometry Helper (Day 4) ===")
    shape: str = input("Shape (rectangle / circle / triangle / box): ").strip().lower()
    try:
        if shape == "rectangle":
            w = float(input("Width: ").strip())
            h = float(input("Height: ").strip())
            print(f"Rectangle area = {rectangle_area(w, h)}")
        elif shape == "circle":
            r = float(input("Radius: ").strip())
            print(f"Circle area = {circle_area(r)}")
        elif shape == "triangle":
            b = float(input("Base: ").strip())
            h = float(input("Height: ").strip())
            print(f"Triangle area = {triangle_area(b, h)}")
        elif shape == "box":
            length = float(input("Length: ").strip())
            width = float(input("Width: ").strip())
            raw_h = input(f"Height (Enter for {DEFAULT_HEIGHT}): ").strip()
            vol = (
                box_volume(length, width)
                if raw_h == ""
                else box_volume(length, width, float(raw_h))
            )
            print(f"Box volume = {vol}")
        else:
            print("Unknown shape. Choose rectangle, circle, triangle, or box.")
    except ValueError as error:
        print(f"Check your input: {error}")


if __name__ == "__main__":
    main()
