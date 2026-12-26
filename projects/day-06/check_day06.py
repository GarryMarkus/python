"""Self-checks for Day 6 (word_frequency.py)."""

from word_frequency import count_words, shared_and_unique_words, summarize, top_words

counts = count_words("Python, python! Learn code and python.")
assert counts == {"python": 3, "learn": 1, "code": 1, "and": 1}
assert top_words({"b": 2, "a": 2, "c": 5}, limit=2) == [("c", 5), ("a", 2)]
assert "Unique: 4 | Total: 6" in summarize(counts)

ops = shared_and_unique_words("python lists dicts", "python sets dicts")
assert ops["intersection"] == ["dicts", "python"]
assert ops["union"] == ["dicts", "lists", "python", "sets"]

print("All Day 6 checks passed.")
