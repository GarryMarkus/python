"""Day 4 Lab 2: Geometry helper with typed functions and default args."""

PI: float = 3.14159
DEFAULT_HEIGHT: float = 1.0


def rectangle_area(width: float, height: float) -> float:
    """Return the area of a rectangle."""
    if width < 0 or height < 0:
        raise ValueError("Dimensions cannot be negative.")
    return round(width * height, 2)


def circle_area(radius: float, pi: float = PI) -> float:
    """Return the area of a circle."""
    if radius < 0:
        raise ValueError("Radius cannot be negative.")
    return round(pi * (radius ** 2), 2)


def triangle_area(base: float, height: float = DEFAULT_HEIGHT) -> float:
    """Return the area of a triangle."""
    if base < 0 or height < 0:
        raise ValueError("Dimensions cannot be negative.")
    return round(0.5 * base * height, 2)


def box_volume(length: float, width: float, height: float = DEFAULT_HEIGHT) -> float:
    """Return the volume of a box using an optional default height."""
    if length < 0 or width < 0 or height < 0:
        raise ValueError("Dimensions cannot be negative.")
    return round(length * width * height, 2)


def main() -> None:
    print("=== Geometry Helper ===")
    print("Rectangle (4 x 5)  :", rectangle_area(4, 5))
    print("Circle (r = 2)     :", circle_area(2))
    print("Triangle (6 x 4)   :", triangle_area(6, 4))
    print("Box (2 x 3 x def)  :", box_volume(2, 3))


if __name__ == "__main__":
    main()
