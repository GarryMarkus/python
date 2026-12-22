export default {
  slug: "day-11-dicts-two-sum-group-anagrams",
  dayNumber: 11,
  track: "python",
  pageTitle: "Day 11: Dictionaries, #1 Two Sum & #49 Group Anagrams",
  description:
    "Master Python dictionaries (.get, .items, .keys, .values) with a compact Word-Frequency script — then solve LeetCode #1 Two Sum (O(n) complement map) and #49 Group Anagrams (26-char count tuple key).",
  shortNavLabel: "11 · Dicts, #1 & #49",
  hubTitle: "Python + DSA Day 3 · Dicts, #1 Two Sum & #49 Group Anagrams",
  hubSummary:
    "Build a Word-Frequency counter with dict methods, solve Two Sum in one O(n) pass, and group anagrams with hashable 26-slot count tuples.",
  keywords: [
    "dict", "dictionary", "get", "items", "keys", "values", "setdefault",
    "word frequency", "hashable", "tuple", "leetcode", "two sum", "1",
    "group anagrams", "49", "complement", "DSA",
  ],
  metaChips: [
    { label: "DAY 11 · PY + DSA 03", tone: "blue" },
    { label: "~2.25H SESSION" },
    { label: "2 FIGURES · 3 LABS" },
  ],
  heroHeading: ["Dictionaries, #1 Two Sum & #49 Group Anagrams"],
  heroLead: [
    "Part 1 covers Python dictionaries (.get, .items, .keys, .values) and a compact Word-Frequency counter. Part 2 applies hash maps to two classic interview problems: #1 Two Sum and #49 Group Anagrams.",
  ],
  dividerLabel: "PART 01 · PYTHON DICTIONARIES",
  outline: [
    { href: "#dicts", sideLabel: "01 · Dictionaries & Word Freq", pillLabel: "01 Dicts", search: "dict get items keys values word frequency" },
    { href: "#two-sum", sideLabel: "02 · #1 Two Sum", pillLabel: "02 #1", search: "two sum complement index hash map O(n)" },
    { href: "#group-anagrams", sideLabel: "03 · #49 Group Anagrams", pillLabel: "03 #49", search: "group anagrams tuple hashable 26 count setdefault" },
    { href: "#practice", sideLabel: "04 · Quiz & Checklist", pillLabel: "04 Quiz" },
  ],
  cmdPlaceholder: "Jump to dict methods, word frequency, hashable, Two Sum (#1) or Group Anagrams (#49)",
  quizTitle: "Quick Quiz & Day 11 Checklist",
  quizSectionNum: "04",
  quizQuestions: [
    {
      id: "d11-q1",
      question: ["1. What does ", { code: "counts.get(word, 0)" }, " return when ", { code: "word" }, " is not yet in ", { code: "counts" }, "?"],
      options: [
        { label: ["Raises ", { code: "KeyError" }], correct: false },
        { label: ["Returns ", { code: "0" }, " without inserting the key."], correct: true },
        { label: ["Inserts ", { code: "word: 0" }, " and returns ", { code: "None" }, "."], correct: false },
      ],
      explanation: "dict.get(k, default) returns default safely when k is missing and leaves the dict unchanged.",
    },
    {
      id: "d11-q2",
      question: ["2. In ", { code: "two_sum" }, ", why do we check ", { code: "if complement in seen_index:" }, " BEFORE storing ", { code: "seen_index[value] = index" }, "?"],
      options: [
        { label: ["So the same element at ", { code: "index" }, " cannot be paired with itself (e.g. ", { code: "3 + 3 = 6" }, " using one ", { code: "3" }, ")."], correct: true },
        { label: ["Because Python forbids modifying a dict inside a ", { code: "for" }, " loop."], correct: false },
        { label: ["To force the output indices to be sorted descending."], correct: false },
      ],
      explanation: "Checking before inserting guarantees we only match against earlier, distinct indices while still solving [3, 3] cleanly.",
    },
    {
      id: "d11-q3",
      question: ["3. Why does ", { code: "group_anagrams" }, " convert ", { code: "counts = [0] * 26" }, " with ", { code: "tuple(counts)" }, " before using it as a dict key?"],
      options: [
        { label: ["Lists are mutable and unhashable (", { code: "TypeError" }, "); tuples of ints are immutable and hashable."], correct: true },
        { label: ["Tuples sort themselves automatically."], correct: false },
        { label: ["Dictionaries only allow keys of length 26."], correct: false },
      ],
      explanation: "Dict keys must be hashable (constant hash during their lifetime). A list raises TypeError: unhashable type: 'list'.",
    },
    {
      id: "d11-q4",
      question: ["4. Which expression loops over both keys and values of a dictionary ", { code: "counts" }, " cleanly?"],
      options: [
        { label: [{ code: "for word, freq in counts.items():" }], correct: true },
        { label: [{ code: "for word, freq in counts.keys():" }], correct: false },
        { label: [{ code: "for word, freq in counts.values():" }], correct: false },
      ],
      explanation: ".items() yields (key, value) pairs; .keys() yields only keys and .values() yields only values.",
    },
    {
      id: "d11-q5",
      question: ["5. What is the time complexity of ", { code: "group_anagrams" }, " using a 26-char count tuple key on ", { code: "n" }, " words of average length ", { code: "k" }, "?"],
      options: [
        { label: [{ code: "O(n * k)" }], correct: true },
        { label: [{ code: "O(n * k log k)" }], correct: false },
        { label: [{ code: "O(n^2)" }], correct: false },
      ],
      explanation: "Each word is scanned once in O(k) to fill 26 fixed slots, avoiding the O(k log k) sort per word.",
    },
  ],
  checklistItems: [
    { id: "d11-dict", label: ["Practice .get(), .items(), .keys(), and .values() on a frequency dict."] },
    { id: "d11-word", label: ["Run word_frequency.py and trace the descending count sort key (-pair[1], pair[0])."] },
    { id: "d11-twosum", label: ["Solve #1 Two Sum in one O(n) pass using a complement index dict."] },
    { id: "d11-anag", label: ["Solve #49 Group Anagrams using a hashable 26-char count tuple key."] },
    { id: "d11-tests", label: ["Pass python projects/day-11/check_day11.py and commit Day 11 scripts."] },
  ],
  recapBullets: [
    { lead: [{ strong: "Dict Views" }], body: ["Use ", { code: ".get(k, 0)" }, " for safe lookups, ", { code: ".items()" }, " for ", { code: "(k, v)" }, " pairs, ", { code: ".keys()" }, " for unique labels, and ", { code: ".values()" }, " for aggregates."] },
    { lead: [{ strong: "#1 Two Sum" }], body: ["Store ", { code: "value -> index" }, " as you scan left to right, checking ", { code: "target - value" }, " before inserting so no index pairs with itself."] },
    { lead: [{ strong: "Hashable Keys" }], body: ["Only immutable objects containing immutable items (like ", { code: "tuple" }, " of ", { code: "int" }, ") can be dict keys; lists raise ", { code: "TypeError" }, "."] },
    { lead: [{ strong: "#49 Group Anagrams" }], body: ["Convert each word's 26-slot frequency list to ", { code: "tuple(counts)" }, " and group via ", { code: "groups.setdefault(key, []).append(word)" }, " in ", { code: "O(n * k)" }, " time."] },
  ],
};
