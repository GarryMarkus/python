"""Run with Python to verify Day 11 Word-Frequency script + doctests."""

import doctest

import word_frequency
from word_frequency import count_words, summarize, top_words

result = doctest.testmod(word_frequency)
assert result.failed == 0, "Doctest failed in word_frequency"

counts = count_words("Code fast, learn code, ship CODE!")
assert counts == {"code": 3, "fast": 1, "learn": 1, "ship": 1}
assert top_words(counts, limit=2) == [("code", 3), ("fast", 1)]
assert "Unique: 4 | Total: 6" in summarize(counts)
assert count_words("... !!!") == {}

print("All Day 11 checks passed.")
