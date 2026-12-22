"""Self-checks for DSA 01 (watermelon.py and way_too_long_words.py)."""

import doctest

import watermelon
import way_too_long_words
from watermelon import can_split_watermelon, format_answer
from way_too_long_words import abbreviate_word

for module in (watermelon, way_too_long_words):
    result = doctest.testmod(module)
    assert result.failed == 0, f"Doctest failed in {module.__name__}"

assert can_split_watermelon(2) is False
assert can_split_watermelon(0) is False
assert can_split_watermelon(3) is False
assert can_split_watermelon(4) is True
assert can_split_watermelon(8) is True
assert format_answer(2) == "NO"
assert format_answer(10) == "YES"

assert abbreviate_word("word") == "word"
assert abbreviate_word("abcdefghij") == "abcdefghij"
assert abbreviate_word("abcdefghijk") == "a9k"
assert abbreviate_word("localization") == "l10n"
assert abbreviate_word("internationalization") == "i18n"

print("All DSA 01 checks passed.")
