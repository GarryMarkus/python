"""Day 12 Python Lab: Sets & Tuples (operations, immutability, unpacking).

Shows union (|), intersection (&), difference (-), symmetric difference (^),
and idiomatic tuple unpacking with *rest capture.
"""


def compare_sets(
    first: set[str],
    second: set[str],
) -> dict[str, set[str]]:
    """Return union, intersection, difference, and symmetric difference.

    >>> out = compare_sets({'git', 'sql'}, {'sql', 'dsa'})
    >>> sorted(out['intersection']), sorted(out['only_first'])
    (['sql'], ['git'])
    """
    return {
        "union": first | second,
        "intersection": first & second,
        "only_first": first - second,
        "either_only": first ^ second,
    }


def unpack_record(record: tuple[str, int, str, str]) -> str:
    """Unpack a fixed 4-tuple record without manual numeric indexing.

    >>> unpack_record(('Ada', 1815, 'London', 'Math'))
    'Ada (1815) -> London, Math'
    """
    name, year, city, focus = record
    return f"{name} ({year}) -> {city}, {focus}"


def split_first_and_rest(values: tuple[int, ...]) -> tuple[int, list[int]]:
    """Return the first element and a list of remaining items using *rest.

    >>> split_first_and_rest((10, 20, 30, 40))
    (10, [20, 30, 40])
    """
    if not values:
        raise ValueError("Tuple must contain at least one element.")
    head, *rest = values
    return head, rest


def main() -> None:
    """Demonstrate set operations and tuple unpacking in the terminal."""
    week1 = {"git", "venv", "strings", "functions"}
    week2 = {"functions", "loops", "lists", "dicts", "sets"}
    ops = compare_sets(week1, week2)
    print("=== Sets & Tuples (Day 12) ===")
    print("Union       :", sorted(ops["union"]))
    print("Intersection:", sorted(ops["intersection"]))
    print("Only Week 1 :", sorted(ops["only_first"]))
    print("Either only :", sorted(ops["either_only"]))
    print(unpack_record(("Grace", 1906, "New York", "Compilers")))


if __name__ == "__main__":
    main()
