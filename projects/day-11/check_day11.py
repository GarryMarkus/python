"""Run with Python to verify Word-Frequency, #1 Two Sum, and #49 + doctests."""

import doctest

import group_anagrams
import two_sum
import word_frequency
from group_anagrams import group_anagrams as solve_group_anagrams
from group_anagrams import letter_key
from two_sum import two_sum as solve_two_sum
from word_frequency import count_words, summarize, top_words

for module in (word_frequency, two_sum, group_anagrams):
    result = doctest.testmod(module)
    assert result.failed == 0, f"Doctest failed in {module.__name__}"

# 1. Word-Frequency checks
counts = count_words("Code fast, learn code, ship CODE!")
assert counts == {"code": 3, "fast": 1, "learn": 1, "ship": 1}
assert top_words(counts, limit=2) == [("code", 3), ("fast", 1)]
assert "Unique: 4 | Total: 6" in summarize(counts)
assert count_words("... !!!") == {}

# 2. LeetCode #1 Two Sum checks
assert solve_two_sum([2, 7, 11, 15], 9) == [0, 1]
assert solve_two_sum([3, 2, 4], 6) == [1, 2]
assert solve_two_sum([3, 3], 6) == [0, 1]
assert solve_two_sum([-3, 4, 3, 90], 0) == [0, 2]
assert solve_two_sum([1, 2, 3], 99) == []

# 3. LeetCode #49 Group Anagrams checks
assert len(letter_key("abc")) == 26
assert letter_key("eat") == letter_key("ate") == letter_key("tea")
grouped = solve_group_anagrams(["eat", "tea", "tan", "ate", "nat", "bat"])
canonical = sorted(sorted(g) for g in grouped)
assert canonical == [["ate", "eat", "tea"], ["bat"], ["nat", "tan"]]
assert solve_group_anagrams([""]) == [[""]]
assert solve_group_anagrams([]) == []

print("All Day 11 checks passed.")
