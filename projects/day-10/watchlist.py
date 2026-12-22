"""Day 10 Python Lab: Minimal in-memory Watchlist using list methods.

Practices .append(), .pop(), .sort(), enumerate(), and list comprehensions
with pure helper functions that keep prompting inside main().
"""


def add_title(watchlist: list[str], title: str) -> str:
    """Append a cleaned title to watchlist and return the stored string.

    >>> items: list[str] = []
    >>> add_title(items, "  Arrival  ")
    'Arrival'
    >>> items
    ['Arrival']
    """
    cleaned = " ".join(title.strip().split())
    if not cleaned:
        raise ValueError("Title cannot be blank.")
    watchlist.append(cleaned)
    return cleaned


def remove_at(watchlist: list[str], position: int) -> str:
    """Pop and return the title at 1-based position from watchlist.

    >>> items = ['Dune', 'Arrival']
    >>> remove_at(items, 1)
    'Dune'
    >>> items
    ['Arrival']
    """
    if not (1 <= position <= len(watchlist)):
        raise IndexError(f"Choose a position from 1 to {len(watchlist)}.")
    return watchlist.pop(position - 1)


def sort_titles(watchlist: list[str]) -> list[str]:
    """Sort watchlist alphabetically in place (case-insensitive) and return it.

    >>> sort_titles(['zeta', 'Alpha', 'beta'])
    ['Alpha', 'beta', 'zeta']
    """
    watchlist.sort(key=str.casefold)
    return watchlist


def filter_titles(watchlist: list[str], query: str) -> list[str]:
    """Return matching titles using a case-insensitive list comprehension.

    >>> filter_titles(['Dune', 'Dune Part Two', 'Arrival'], 'dune')
    ['Dune', 'Dune Part Two']
    """
    needle = query.strip().casefold()
    return [title for title in watchlist if needle in title.casefold()]


def format_watchlist(watchlist: list[str]) -> str:
    """Format watchlist items as a numbered list using enumerate()."""
    if not watchlist:
        return "(Watchlist is empty)"
    lines = [f"{idx}. {title}" for idx, title in enumerate(watchlist, start=1)]
    return "\n".join(lines)


def main() -> None:
    """Demonstrate an interactive Watchlist helper session."""
    items = ["Interstellar", "Arrival", "Dune"]
    print("=== Watchlist Helper (Day 10) ===")
    add_title(items, "  Blade Runner 2049 ")
    sort_titles(items)
    print(format_watchlist(items))
    removed = remove_at(items, 2)
    print(f"\nWatched & popped: {removed}")
    print(f"Matches for 'dune': {filter_titles(items, 'dune')}")


if __name__ == "__main__":
    main()
