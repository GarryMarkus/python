export default {
  slug: "dsa-03-counting-dict-lookup",
  dayNumber: 3,
  track: "dsa",
  contentFolder: "dsa",
  contentFile: "dsa03",
  pageTitle: "DSA 03: Dictionary Lookup",
  description:
    "Learn how hash functions turn keys into O(1) average cell jumps, use dicts as fast indexes and counters, and replace O(n^2) nested loops with O(n) complement maps.",
  shortNavLabel: "03 · Dictionary Lookup",
  hubTitle: "Dictionary Lookup",
  hubSummary:
    "Hash functions, O(1) key lookup, dict as an index, counting, and complement maps.",
  keywords: [
    "DSA", "hash table", "hash function", "collision", "load factor", "index",
    "counting", "dict", "get", "complement", "O(n^2)", "O(n)",
    "codeforces", "59A", "word", "leetcode", "1", "two sum", "2026-12-25",
  ],
  metaChips: [
    { label: "DSA 03 · HASH MAPS", tone: "blue" },
    { label: "~45M–1H SESSION" },
    { label: "2 FIGURES · 2 LABS" },
  ],
  heroHeading: ["Dictionary Lookup"],
  heroLead: [
    "Paired with Day 11 (dictionaries) · Fri Dec 25. Learn why Python dicts find keys in O(1) average time, how to use a dict as a fast index or counter, and how to turn O(n^2) pair scans into one O(n) pass.",
  ],
  dividerLabel: "DSA · MODULE 03",
  outline: [
    { href: "#how-hashing-works", sideLabel: "01 · How Hash Tables Work", pillLabel: "01 Hashing", search: "hash function cells deterministic collision load factor 0.7" },
    { href: "#case-counting", sideLabel: "02 · Counting with dict.get()", pillLabel: "02 Counting", search: "59A word upper lower count tie dict.get" },
    { href: "#complement-map", sideLabel: "03 · Complement Lookup", pillLabel: "03 Lookup", search: "1 two sum brute force complement O(n)" },
    { href: "#extra-practice", sideLabel: "04 · Practice Drills", pillLabel: "04 Drills", search: "intersection missing letter first unique character subset exercises" },
    { href: "#practice", sideLabel: "05 · Quiz & Checklist", pillLabel: "05 Quiz" },
  ],
  cmdPlaceholder: "Jump to hash functions, load factor, counting, complement map or drills",
  quizTitle: "Quick Quiz & DSA 03 Checklist",
  quizSectionNum: "05",
  quizQuestions: [
    {
      id: "dsa3-q1",
      question: ["1. What single rule MUST a valid hash function always obey?"],
      options: [
        { label: ["It must return the exact same number every time it is given the same key."], correct: true },
        { label: ["It must include a random number or the current clock time."], correct: false },
        { label: ["It must only return digits from 1 to 9."], correct: false },
      ],
      explanation: "If the same key hashed to different cells on different calls, lookups could never find where the value was stored.",
    },
    {
      id: "dsa3-q2",
      question: ["2. Why do hash tables aim for a load factor near ", { code: "0.7" }, " (7 elements per 10 cells)?"],
      options: [
        { label: ["To keep collisions rare so lookups stay O(1) average without wasting excessive memory."], correct: true },
        { label: ["Because Python dicts can only hold 70% of RAM."], correct: false },
        { label: ["To guarantee every key hashes into cell 0."], correct: false },
      ],
      explanation: "Too few cells cause long collision chains (degrading toward O(n)); too many empty cells waste memory.",
    },
    {
      id: "dsa3-q3",
      question: ["3. In complement lookup, why check ", { code: "if complement in seen_index:" }, " BEFORE storing ", { code: "seen_index[value] = index" }, "?"],
      options: [
        { label: ["So an element at ", { code: "index" }, " cannot pair with itself (e.g. ", { code: "3 + 3 = 6" }, " using one ", { code: "3" }, ")."], correct: true },
        { label: ["Because Python forbids mutating a dict inside a loop."], correct: false },
        { label: ["To keep the dictionary sorted descending."], correct: false },
      ],
      explanation: "Checking first guarantees we only match strictly earlier indices while still solving [3, 3] cleanly.",
    },
    {
      id: "dsa3-q4",
      question: ["4. When uppercase and lowercase counts tie (like ", { code: '"maTRIx"' }, "), what case should be returned?"],
      options: [
        { label: ["Lowercase (only convert to upper if uppercase is strictly greater)."], correct: true },
        { label: ["Uppercase."], correct: false },
        { label: ["Leave the word mixed-case."], correct: false },
      ],
      explanation: "Using > (not >=) ensures ties default cleanly to word.lower().",
    },
  ],
  checklistItems: [
    { id: "dsa3-hash", label: ["Explain how hashing jumps to a cell in O(1) average time and why load factor stays <= 0.7."] },
    { id: "dsa3-59a", label: ["Solve CF 59A (Word, 800) with dict.get() and strict > tie-break."] },
    { id: "dsa3-two-sum", label: ["Solve LC #1 (Two Sum, Easy) in both O(n^2) brute force and O(n) dict."] },
    { id: "dsa3-drills", label: ["Pick one extra O(n) dict drill (array subset, intersection, or first unique char)."] },
    { id: "dsa3-tests", label: ["Pass python projects/dsa-03/check_dsa03.py cleanly."] },
  ],
  recapBullets: [
    { lead: [{ strong: "Hash Jump" }], body: ["A deterministic hash function turns a key into a cell number so lookups average O(1) instead of scanning every item."] },
    { lead: [{ strong: "Worst Case vs Rule of Thumb" }], body: ["If every key collides into one cell, lookup drops to O(n). Keeping load factor near 0.7 avoids crowding."] },
    { lead: [{ strong: "Dict as an Index" }], body: ["Even unpaired lists get faster when stored as dict keys — turning O(n * m) subset scans into O(n + m)."] },
    { lead: [{ strong: "Check Before Insert" }], body: ["In pair-sum lookup, test ", { code: "target - value in seen_index" }, " before inserting the current index."] },
  ],
};
