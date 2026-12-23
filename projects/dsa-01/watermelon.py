# CF 4A - Watermelon (800)
def can_split_watermelon(w):
    if w > 2 and w % 2 == 0:
        return "YES"
    return "NO"


if __name__ == "__main__":
    print(can_split_watermelon(2))   # NO
    print(can_split_watermelon(4))   # YES
    print(can_split_watermelon(5))   # NO
    print(can_split_watermelon(8))   # YES
    print(can_split_watermelon(100)) # YES
