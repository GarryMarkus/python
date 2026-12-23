# CF 71A - Way Too Long Words (800)
def abbreviate_word(word):
    if len(word) <= 10:
        return word
    return word[0] + str(len(word) - 2) + word[-1]


if __name__ == "__main__":
    print(abbreviate_word("word"))                  # word
    print(abbreviate_word("characters"))            # characters
    print(abbreviate_word("localization"))          # l10n
    print(abbreviate_word("internationalization"))  # i18n
