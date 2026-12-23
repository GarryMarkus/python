"""Self-checks for DSA 01 (watermelon.py and way_too_long_words.py)."""

from watermelon import can_split_watermelon
from way_too_long_words import abbreviate_word

assert can_split_watermelon(2) == "NO"
assert can_split_watermelon(0) == "NO"
assert can_split_watermelon(3) == "NO"
assert can_split_watermelon(4) == "YES"
assert can_split_watermelon(8) == "YES"
assert can_split_watermelon(10) == "YES"

assert abbreviate_word("word") == "word"
assert abbreviate_word("abcdefghij") == "abcdefghij"
assert abbreviate_word("abcdefghijk") == "a9k"
assert abbreviate_word("localization") == "l10n"
assert abbreviate_word("internationalization") == "i18n"

print("All DSA 01 checks passed.")
