"""Day 5 Lab 02: In-Memory Watchlist Manager (list methods & comprehensions)."""


def add_title(watchlist, title):
    cleaned = " ".join(title.strip().split())
    if not cleaned:
        raise ValueError("Title cannot be blank.")
    watchlist.append(cleaned)
    return cleaned


def remove_at(watchlist, position):
    if not (1 <= position <= len(watchlist)):
        raise IndexError(f"Choose a position from 1 to {len(watchlist)}.")
    return watchlist.pop(position - 1)


def sort_titles(watchlist):
    watchlist.sort(key=str.casefold)
    return watchlist


def filter_titles(watchlist, query):
    needle = query.strip().casefold()
    return [title for title in watchlist if needle in title.casefold()]


def format_watchlist(watchlist):
    if not watchlist:
        return "(Watchlist is empty)"
    return "\n".join(f"{idx}. {title}" for idx, title in enumerate(watchlist, start=1))


def main():
    items = ["Interstellar", "Arrival", "Dune"]
    print("=== Watchlist Manager (Day 5) ===")
    add_title(items, "  Blade Runner 2049 ")
    sort_titles(items)
    print(format_watchlist(items))
    removed = remove_at(items, 2)
    print(f"\nWatched & popped: {removed}")
    print(f"Matches for 'dune': {filter_titles(items, 'dune')}")


if __name__ == "__main__":
    main()
