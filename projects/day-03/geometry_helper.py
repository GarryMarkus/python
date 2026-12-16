"""
Day 3 Project 2: Geometry Helper
Concepts used: def, parameters, return values, default arguments, main()
"""


def rectangle_area(width, height):
    """Return the area of a rectangle."""
    return round(width * height, 2)


def circle_area(radius, pi=3.14159):
    """Return the area of a circle using pi."""
    return round(pi * (radius ** 2), 2)


def triangle_area(base, height=1.0):
    """Return the area of a triangle (defaults to height 1.0)."""
    return round(0.5 * base * height, 2)


def box_volume(length, width, height=1.0):
    """Return the volume of a 3D box (defaults to height 1.0)."""
    return round(length * width * height, 2)


def main():
    print("=== Geometry Helper ===")
    shape = input("Shape (rectangle / circle / triangle / box): ").strip().lower()

    if shape == "rectangle":
        w = float(input("Width: "))
        h = float(input("Height: "))
        print(f"Rectangle area = {rectangle_area(w, h)}")
    elif shape == "circle":
        r = float(input("Radius: "))
        print(f"Circle area = {circle_area(r)}")
    elif shape == "triangle":
        b = float(input("Base: "))
        h = float(input("Height: "))
        print(f"Triangle area = {triangle_area(b, h)}")
    elif shape == "box":
        l = float(input("Length: "))
        w = float(input("Width: "))
        h_text = input("Height (press Enter for default 1.0): ").strip()
        vol = box_volume(l, w) if h_text == "" else box_volume(l, w, float(h_text))
        print(f"Box volume = {vol}")
    else:
        print("Unknown shape. Choose rectangle, circle, triangle, or box.")


if __name__ == "__main__":
    main()
