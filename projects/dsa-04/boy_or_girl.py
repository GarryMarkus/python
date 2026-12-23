# CF 236A - Boy or Girl (800)
def classify_username(username):
    if len(set(username)) % 2 == 0:
        return "CHAT WITH HER!"
    return "IGNORE HIM!"


if __name__ == "__main__":
    print(classify_username("wjmzbmr"))  # CHAT WITH HER!
    print(classify_username("xiaodao"))  # IGNORE HIM!
