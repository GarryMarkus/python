export default {
  slug: "dsa-03-two-sum-group-anagrams",
  dayNumber: 3,
  track: "dsa",
  contentFolder: "dsa",
  contentFile: "dsa03",
  pageTitle: "DSA 03: Hash Map Indexing & Grouping (#1 Two Sum & #49 Group Anagrams)",
  description:
    "Solve LeetCode #1 Two Sum with an O(n) complement map and #49 Group Anagrams with a hashable 26-char count tuple key.",
  shortNavLabel: "03 · #1 Two Sum & #49",
  hubTitle: "Hash Map Indexing & Grouping · #1 Two Sum & #49 Group Anagrams",
  hubSummary:
    "Solve Two Sum in one O(n) pass using a complement index map, and group anagrams using immutable 26-slot tuple keys.",
  keywords: [
    "DSA", "hashable", "tuple", "leetcode", "two sum", "1",
    "group anagrams", "49", "complement", "setdefault",
  ],
  metaChips: [
    { label: "DSA 03 · HASH MAPS", tone: "blue" },
    { label: "~1.25H SESSION" },
    { label: "2 FIGURES · 2 LABS" },
  ],
  heroHeading: ["Hash Map Indexing & Grouping: #1 & #49"],
  heroLead: [
    "Apply hash maps to two foundational interview problems: one-pass complement lookup (#1 Two Sum) and hashable 26-slot count tuples (#49 Group Anagrams).",
  ],
  dividerLabel: "ARRAYS & HASHING · MODULE 03",
  outline: [
    { href: "#two-sum", sideLabel: "01 · #1 Two Sum", pillLabel: "01 #1", search: "two sum complement index hash map O(n)" },
    { href: "#group-anagrams", sideLabel: "02 · #49 Group Anagrams", pillLabel: "02 #49", search: "group anagrams tuple hashable 26 count setdefault" },
    { href: "#practice", sideLabel: "03 · Quiz & Checklist", pillLabel: "03 Quiz" },
  ],
  cmdPlaceholder: "Jump to Two Sum (#1), complement map, hashable or Group Anagrams (#49)",
  quizTitle: "Quick Quiz & DSA 03 Checklist",
  quizSectionNum: "03",
  quizQuestions: [
    {
      id: "dsa3-q1",
      question: ["1. In ", { code: "two_sum" }, ", why do we check ", { code: "if complement in seen_index:" }, " BEFORE storing ", { code: "seen_index[value] = index" }, "?"],
      options: [
        { label: ["So the same element at ", { code: "index" }, " cannot be paired with itself (e.g. ", { code: "3 + 3 = 6" }, " using one ", { code: "3" }, ")."], correct: true },
        { label: ["Because Python forbids modifying a dict inside a ", { code: "for" }, " loop."], correct: false },
        { label: ["To force the output indices to be sorted descending."], correct: false },
      ],
      explanation: "Checking before inserting guarantees we only match against earlier, distinct indices while still solving [3, 3] cleanly.",
    },
    {
      id: "dsa3-q2",
      question: ["2. Why does ", { code: "group_anagrams" }, " convert ", { code: "counts = [0] * 26" }, " with ", { code: "tuple(counts)" }, " before using it as a dict key?"],
      options: [
        { label: ["Lists are mutable and unhashable (", { code: "TypeError" }, "); tuples of ints are immutable and hashable."], correct: true },
        { label: ["Tuples sort themselves automatically."], correct: false },
        { label: ["Dictionaries only allow keys of length 26."], correct: false },
      ],
      explanation: "Dict keys must be hashable (constant hash during their lifetime). A list raises TypeError: unhashable type: 'list'.",
    },
    {
      id: "dsa3-q3",
      question: ["3. What is the time complexity of ", { code: "group_anagrams" }, " using a 26-char count tuple key on ", { code: "n" }, " words of average length ", { code: "k" }, "?"],
      options: [
        { label: [{ code: "O(n * k)" }], correct: true },
        { label: [{ code: "O(n * k log k)" }], correct: false },
        { label: [{ code: "O(n^2)" }], correct: false },
      ],
      explanation: "Each word is scanned once in O(k) to fill 26 fixed slots, avoiding the O(k log k) sort per word.",
    },
  ],
  checklistItems: [
    { id: "dsa3-twosum", label: ["Solve #1 Two Sum in one O(n) pass using a complement index dict."] },
    { id: "dsa3-anag", label: ["Solve #49 Group Anagrams using a hashable 26-char count tuple key."] },
    { id: "dsa3-tests", label: ["Pass python projects/dsa-03/check_dsa03.py cleanly."] },
  ],
  recapBullets: [
    { lead: [{ strong: "#1 Two Sum" }], body: ["Store ", { code: "value -> index" }, " as you scan left to right, checking ", { code: "target - value" }, " before inserting so no index pairs with itself."] },
    { lead: [{ strong: "Hashable Keys" }], body: ["Only immutable objects containing immutable items (like ", { code: "tuple" }, " of ", { code: "int" }, ") can be dict keys; lists raise ", { code: "TypeError" }, "."] },
    { lead: [{ strong: "#49 Group Anagrams" }], body: ["Convert each word's 26-slot frequency list to ", { code: "tuple(counts)" }, " and group via ", { code: "groups.setdefault(key, []).append(word)" }, " in ", { code: "O(n * k)" }, " time."] },
  ],
};
