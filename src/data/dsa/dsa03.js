export default {
  slug: "dsa-03-counting-dict-lookup",
  dayNumber: 3,
  track: "dsa",
  contentFolder: "dsa",
  contentFile: "dsa03",
  pageTitle: "DSA 03: Counting & Dictionary Lookup (Brute vs Map)",
  description:
    "Count characters safely with dict.get(), then compare O(n^2) brute-force pair scanning against O(n) complement dictionary lookup.",
  shortNavLabel: "03 · Counting & Dict Lookup",
  hubTitle: "Counting & Dictionary Lookup (Brute vs Map)",
  hubSummary:
    "Paired with Python Day 11 (dicts: .get(), .items()) · Fri 2026-12-25 half-day: tally cases with dict.get() and speed up pair lookup from O(n^2) to O(n).",
  keywords: [
    "DSA", "counting", "dict", "get", "complement", "O(n^2)", "O(n)",
    "codeforces", "59A", "word", "leetcode", "1", "two sum", "2026-12-25",
  ],
  metaChips: [
    { label: "DSA 03 · FRI DEC 25", tone: "blue" },
    { label: "~45M–1H · HALF-DAY" },
    { label: "PAIRED: DAY 11" },
  ],
  heroHeading: ["Counting & Dictionary Lookup (Brute vs Map)"],
  heroLead: [
    "Paired with Python Day 11 (dictionaries: .get(), .items()) for Fri 2026-12-25 (following Thu 2026-12-24 recovery day). Practice counting buckets and replace O(n^2) nested loops with an O(n) complement map.",
  ],
  dividerLabel: "HABIT-FIRST DSA · FRI 2026-12-25",
  outline: [
    { href: "#case-counting", sideLabel: "01 · Counting with dict.get()", pillLabel: "01 Counting", search: "59A word upper lower count tie dict.get" },
    { href: "#complement-map", sideLabel: "02 · Brute vs Complement Map", pillLabel: "02 Dict Lookup", search: "1 two sum brute force complement O(n)" },
    { href: "#practice", sideLabel: "03 · Quiz & Checklist", pillLabel: "03 Quiz" },
  ],
  cmdPlaceholder: "Jump to counting, tie-breaking, brute force vs complement map or Two Sum",
  quizTitle: "Quick Quiz & DSA 03 Checklist",
  quizSectionNum: "03",
  quizQuestions: [
    {
      id: "dsa3-q1",
      question: ["1. When uppercase and lowercase counts tie (like ", { code: '"maTRIx"' }, "), what case should be returned?"],
      options: [
        { label: ["Lowercase (only convert to upper if uppercase is strictly greater)."], correct: true },
        { label: ["Uppercase."], correct: false },
        { label: ["Leave the word mixed-case."], correct: false },
      ],
      explanation: "Using > (not >=) ensures ties default cleanly to word.lower().",
    },
    {
      id: "dsa3-q2",
      question: ["2. In complement lookup, why check ", { code: "if complement in seen_index:" }, " BEFORE storing ", { code: "seen_index[value] = index" }, "?"],
      options: [
        { label: ["So an element at ", { code: "index" }, " cannot pair with itself (e.g. ", { code: "3 + 3 = 6" }, " using one ", { code: "3" }, ")."], correct: true },
        { label: ["Because Python forbids mutating a dict inside a loop."], correct: false },
        { label: ["To keep the dictionary sorted descending."], correct: false },
      ],
      explanation: "Checking first guarantees we only match strictly earlier indices while still solving [3, 3] cleanly.",
    },
    {
      id: "dsa3-q3",
      question: ["3. What time complexity do nested loops vs a complement dict achieve on pair-sum search?"],
      options: [
        { label: [{ code: "O(n^2)" }, " brute force vs ", { code: "O(n)" }, " complement map."], correct: true },
        { label: [{ code: "O(n log n)" }, " brute force vs ", { code: "O(1)" }, " map."], correct: false },
        { label: ["Both are always ", { code: "O(n)" }, "."], correct: false },
      ],
      explanation: "Each dictionary lookup averages O(1), turning n(n-1)/2 pair checks into a single pass.",
    },
  ],
  checklistItems: [
    { id: "dsa3-59a", label: ["Solve CF 59A (Word, 800) with dict.get() and strict > tie-break."] },
    { id: "dsa3-two-sum", label: ["Solve LC #1 (Two Sum, Easy) in both O(n^2) brute force and O(n) dict."] },
    { id: "dsa3-tests", label: ["Pass python projects/dsa-03/check_dsa03.py cleanly."] },
  ],
  recapBullets: [
    { lead: [{ strong: "Safe Counting" }], body: ["Use ", { code: "counts[k] = counts.get(k, 0) + 1" }, " to tally categories without ", { code: "KeyError" }, "."] },
    { lead: [{ strong: "Strict Tie-Break" }], body: ["Test ", { code: "upper > lower" }, " so ties return ", { code: "word.lower()" }, "."] },
    { lead: [{ strong: "Check Before Insert" }], body: ["Store ", { code: "value -> index" }, " only after checking ", { code: "target - value in seen_index" }, "."] },
  ],
};
