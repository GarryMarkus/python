# CF 59A - Word (800)
def normalize_word_case(word):
    counts = {"upper": 0, "lower": 0}
    for ch in word:
        if ch.isupper():
            counts["upper"] += 1
        else:
            counts["lower"] += 1
    if counts["upper"] > counts["lower"]:
        return word.upper()
    return word.lower()


if __name__ == "__main__":
    print(normalize_word_case("HoUse"))   # house
    print(normalize_word_case("ViP"))     # VIP
    print(normalize_word_case("maTRIx"))  # matrix
