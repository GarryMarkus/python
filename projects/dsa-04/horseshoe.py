# CF 228A - Horseshoe (800)
def horseshoes_to_buy(colors):
    return 4 - len(set(colors))


if __name__ == "__main__":
    print(horseshoes_to_buy([1, 7, 3, 3]))  # 1
    print(horseshoes_to_buy([7, 7, 7, 7]))  # 3
    print(horseshoes_to_buy([1, 2, 3, 4]))  # 0
