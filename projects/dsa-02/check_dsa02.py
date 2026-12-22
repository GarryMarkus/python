"""Self-checks for DSA 02 (SimpleHashMap + #242 Valid Anagram) + doctests."""

import doctest

import simple_hash_map
import valid_anagram
from simple_hash_map import SimpleHashMap
from valid_anagram import is_anagram, is_anagram_sorted

for module in (simple_hash_map, valid_anagram):
    result = doctest.testmod(module)
    assert result.failed == 0, f"Doctest failed in {module.__name__}"

hm = SimpleHashMap(capacity=4)
hm.put("ab", 1)
hm.put("ba", 2)  # same ord sum -> same bucket!
assert hm._bucket_index("ab") == hm._bucket_index("ba")
assert len(hm) == 2
assert "ab" in hm and "ba" in hm
assert hm.get("ab") == 1
assert hm.get("ba") == 2
hm.put("ab", 99)
assert len(hm) == 2
assert hm.get("ab") == 99
assert hm.get("missing") is None
assert hm.delete("ab") is True
assert hm.delete("ab") is False
assert hm.get("ba") == 2
assert hm.load_factor() == 0.25

for s, t, expected in [
    ("anagram", "nagaram", True),
    ("rat", "car", False),
    ("aacc", "ccac", False),
    ("", "", True),
    ("ab", "a", False),
    ("listen", "silent", True),
]:
    assert is_anagram(s, t) is expected, (s, t)
    assert is_anagram_sorted(s, t) is expected, (s, t)

print("All DSA 02 checks passed.")
