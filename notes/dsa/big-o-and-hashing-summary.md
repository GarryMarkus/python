# Big-O & Hashing Summary (Week 2 Study Note)

Compact recall sheet covering Big-O growth classes, Python container complexity, hash tables with separate chaining, and the first four Arrays & Hashing patterns (`#217`, `#242`, `#1`, `#49`).

> Note: Stored under `notes/dsa/` instead of `Resources/DSA/` because `resources/` is gitignored on Windows' case-insensitive filesystem so local textbook PDFs stay out of Git history.

## 1. Big-O Growth Classes

| Complexity | Name | Approx. Steps (`n = 1,000`) | Example |
| :--- | :--- | :--- | :--- |
| `O(1)` | Constant | `~1` | `nums[i]`, `x in my_set`, `d[key]` |
| `O(log n)` | Logarithmic | `~10` | Binary search / 7-guess game on `1..100` |
| `O(n)` | Linear | `1,000` | Single loop, `x in my_list` |
| `O(n log n)` | Linearithmic | `~10,000` | `sorted(nums)` |
| `O(n^2)` | Quadratic | `1,000,000` | Nested pair loops (`i < j`) |

Key rule: Big-O ignores constant factors (`2n`, `4n`, and `n / 2` are all `O(n)`) because quadratic growth eventually overtakes every linear multiple.

## 2. Python Container Lookup Speed (Average Case)

| Container | `x in c` | Insert | Hashable / Mutable |
| :--- | :--- | :--- | :--- |
| `list` | `O(n)` | `O(1)` append / `O(n)` insert at 0 | Mutable, **unhashable** |
| `tuple` | `O(n)` | Fixed length | Immutable; hashable if all items are hashable |
| `set` | `O(1)` | `O(1)` average | Mutable container, hashable unique elements only |
| `dict` | `O(1)` (keys) | `O(1)` average | Mutable container, hashable unique keys only |

## 3. Hash Tables Under the Hood

1. **Bucket indexing:** `index = hash(key) % capacity`.
2. **Collision handling (separate chaining):** Store colliding `[key, value]` pairs in a list inside `buckets[index]`, then match `pair[0] == key` linearly.
3. **Worst case vs average case:** All keys landing in one bucket degrades lookup to `O(n)`.
4. **Load factor rule:** Keep `size / capacity <= 0.7` (resize before chains grow long).

## 4. Week 2 Arrays & Hashing Patterns

| Problem | Pattern | Time | Space | Key Invariant |
| :--- | :--- | :--- | :--- | :--- |
| `#217 Contains Duplicate` | Seen `set` | `O(n)` | `O(n)` | Check `x in seen` before `seen.add(x)` |
| `#242 Valid Anagram` | Frequency `dict` | `O(n)` | `O(k)` | Short-circuit on `len(s) != len(t)`; decrement to zero |
| `#1 Two Sum` | Complement `dict` (`value -> idx`) | `O(n)` | `O(n)` | Check `target - x in seen` before storing `idx` |
| `#49 Group Anagrams` | 26-slot count `tuple` key | `O(n * k)` | `O(n * k)` | Convert mutable `list` counts via `tuple(counts)` |

## 5. Blind Recall Drill Checklist

- Re-solve `#217`, `#242`, `#1`, and `#49` from a blank file with zero notes.
- Explain why `tuple(counts)` works as a `dict` key while `counts` (`list`) raises `TypeError`.
- Trace one forced collision in `SimpleHashMap` (`"ab"` and `"ba"`).
- Run `python projects/day-12/check_day12.py` and confirm `All Day 12 checks passed.`
