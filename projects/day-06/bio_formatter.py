"""Day 6 Review 1: Name & Bio Formatter rebuilt with pure typed functions.

Refactors the Day 1 top-level script into reusable helpers with PEP 257
docstrings, doctest examples, type hints, blank-input fallbacks, and PEP 8.
"""

DEFAULT_NAME: str = "Learner"
DEFAULT_HANDLE: str = "@learner"
DEFAULT_ROLE: str = "Python Learner"
DEFAULT_CITY: str = "Remote"


def format_handle(raw_name: str) -> str:
    """Return a lowercase @handle joined by underscores from raw_name.

    >>> format_handle("  aLiCe   sMiTh ")
    '@alice_smith'
    >>> format_handle("   ")
    '@learner'
    """
    words = raw_name.strip().casefold().split()
    if not words:
        return DEFAULT_HANDLE
    return "@" + "_".join(words)


def build_profile(
    raw_name: str,
    raw_role: str = "",
    raw_city: str = "",
    raw_bio: str = "",
) -> dict[str, object]:
    """Return a cleaned profile dictionary with safe defaults for blanks.

    >>> profile = build_profile("  ada   lovelace ", "coder", "", "Hi all")
    >>> (profile["first_name"], profile["handle"], profile["bio_words"])
    ('Ada', '@ada_lovelace', 2)
    """
    name_words = raw_name.strip().title().split()
    clean_name = " ".join(name_words) if name_words else DEFAULT_NAME
    first_name = name_words[0] if name_words else DEFAULT_NAME
    clean_role = " ".join(raw_role.strip().title().split()) or DEFAULT_ROLE
    clean_city = " ".join(raw_city.strip().title().split()) or DEFAULT_CITY
    clean_bio = raw_bio.strip()
    return {
        "name": clean_name,
        "first_name": first_name,
        "handle": format_handle(raw_name),
        "role": clean_role,
        "city": clean_city,
        "bio": clean_bio,
        "bio_words": len(clean_bio.split()),
    }


def format_card(profile: dict[str, object]) -> str:
    """Format a profile dictionary as a printable multi-line summary card."""
    border = "-" * 40
    lines = [
        border,
        f"Name       : {profile['name']}",
        f"First Name : {profile['first_name']}",
        f"Handle     : {profile['handle']}",
        f"Role       : {profile['role']}",
        f"Location   : {profile['city']}",
        f"Bio        : {profile['bio']}",
        f"Bio Words  : {profile['bio_words']}",
        border,
    ]
    return "\n".join(lines)


def main() -> None:
    """Read profile details from the terminal and print the formatted card."""
    print("=== Name & Bio Formatter (Week 1 Review) ===")
    raw_name = input("Enter your full name: ")
    raw_role = input("What are you learning or doing: ")
    raw_city = input("Enter your city: ")
    raw_bio = input("Write a short one-line bio: ")
    profile = build_profile(raw_name, raw_role, raw_city, raw_bio)
    print("\n" + format_card(profile))


if __name__ == "__main__":
    main()
