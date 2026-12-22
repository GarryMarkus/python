"""Day 9 Python Lab: Palindrome Checker via string iteration and slicing.

Compares reverse slicing (cleaned[::-1]) against an explicit half-length
loop that checks matching outer characters without allocating a copy.
"""


def normalize_text(text: str) -> str:
    """Return lowercase alphanumeric characters only using a for loop.

    >>> normalize_text("A man, a plan, a canal: Panama!")
    'amanaplanacanalpanama'
    """
    letters: list[str] = []
    for ch in text.casefold():
        if ch.isalnum():
            letters.append(ch)
    return "".join(letters)


def is_palindrome_slice(text: str) -> bool:
    """Return True if text reads the same forward and backward via slicing.

    >>> is_palindrome_slice("Racecar")
    True
    >>> is_palindrome_slice("python")
    False
    """
    cleaned = normalize_text(text)
    return cleaned == cleaned[::-1]


def is_palindrome_loop(text: str) -> bool:
    """Return True if text is a palindrome using a half-string index loop.

    >>> is_palindrome_loop("Was it a car or a cat I saw?")
    True
    >>> is_palindrome_loop("bicycle")
    False
    """
    cleaned = normalize_text(text)
    length = len(cleaned)
    for index in range(length // 2):
        if cleaned[index] != cleaned[length - 1 - index]:
            return False
    return True


def main() -> None:
    """Read a word or phrase and report whether it is a palindrome."""
    print("=== Palindrome Checker (Day 9) ===")
    raw = input("Enter a word or phrase: ")
    if is_palindrome_slice(raw):
        print(f"Palindrome! Normalized: {normalize_text(raw)}")
    else:
        print(f"Not a palindrome. Reversed: {normalize_text(raw)[::-1]}")


if __name__ == "__main__":
    main()
