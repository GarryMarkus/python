"""Day 5 Lab 2: In-Memory Watchlist Manager (lists and comprehensions)."""


def add_title(watchlist, title):
    cleaned = title.strip()
    if cleaned == "":
        raise ValueError("Title cannot be blank.")
    watchlist.append(cleaned)
    return cleaned


def remove_at(watchlist, position):
    if not (1 <= position <= len(watchlist)):
        raise IndexError(f"Choose a position from 1 to {len(watchlist)}.")
    return watchlist.pop(position - 1)


def sort_titles(watchlist):
    watchlist.sort(key=str.lower)
    return watchlist


def filter_titles(watchlist, query):
    needle = query.strip().lower()
    return [title for title in watchlist if needle in title.lower()]


def format_watchlist(watchlist):
    if not watchlist:
        return "(Watchlist is empty)"
    lines = []
    for number, title in enumerate(watchlist, start=1):
        lines.append(f"{number}. {title}")
    return "\n".join(lines)


def main():
    items = ["Interstellar", "Arrival", "Dune"]
    add_title(items, "  Blade Runner 2049 ")
    sort_titles(items)
    print(format_watchlist(items))
    print("\nWatched & popped:", remove_at(items, 2))
    print("Matches for 'dune':", filter_titles(items, "dune"))


if __name__ == "__main__":
    main()
