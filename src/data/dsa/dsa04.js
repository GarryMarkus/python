export default {
  slug: "dsa-04-set-uniqueness-duplicates",
  dayNumber: 4,
  track: "dsa",
  contentFolder: "dsa",
  contentFile: "dsa04",
  pageTitle: "DSA 04: Sets & Duplicates",
  description:
    "Understand the uniqueness rule of sets, contrast array-based sets with Python's hash-backed set, compare time vs space trade-offs, and detect duplicates in O(n).",
  shortNavLabel: "04 · Sets & Duplicates",
  hubTitle: "Sets & Duplicates",
  hubSummary:
    "Set uniqueness, hash-set speed vs array-set cost, time-space trade-offs, and duplicate checks.",
  keywords: [
    "DSA", "set", "uniqueness", "distinct", "parity", "duplicate", "time vs space",
    "codeforces", "228A", "horseshoe", "236A", "boy or girl",
    "leetcode", "217", "contains duplicate",
  ],
  metaChips: [
    { label: "DSA 04 · SETS & RECALL", tone: "blue" },
    { label: "~45M–1H SESSION" },
    { label: "4 FIGURES · 4 LABS" },
  ],
  heroHeading: ["Sets, Duplicates & Blind Recall"],
  heroLead: [
    "Understand why banning duplicates changes insertion cost, detect repeats in O(n) with a hash set, and verify retention with a blank-file recall of Two Sum.",
  ],
  dividerLabel: "DSA · MODULE 04",
  outline: [
    { href: "#why-sets", sideLabel: "01 · How Sets Enforce Uniqueness", pillLabel: "01 Sets", search: "set duplicate insert search array-based hash-based N+1" },
    { href: "#distinct-counting", sideLabel: "02 · Deduplication & Parity", pillLabel: "02 Uniqueness", search: "228A horseshoe 236A boy or girl distinct set parity" },
    { href: "#duplicate-detection", sideLabel: "03 · Duplicate Trade-Offs", pillLabel: "03 Duplicates", search: "217 contains duplicate time space sort O(n log n) O(n^2) O(n)" },
    { href: "#blind-recall", sideLabel: "04 · Blind Recall: Two Sum", pillLabel: "04 Recall", search: "blind recall two sum leetcode 1 complement dict" },
    { href: "#extra-practice", sideLabel: "05 · Practice Drills", pillLabel: "05 Drills", search: "first duplicate missing letter set operations exercises" },
    { href: "#practice", sideLabel: "06 · Quiz & Checklist", pillLabel: "06 Quiz" },
  ],
  cmdPlaceholder: "Jump to set rules, uniqueness, time-space trade-offs, duplicates, recall or drills",
  quizTitle: "Quick Quiz & DSA 04 Checklist",
  quizSectionNum: "06",
  quizQuestions: [
    {
      id: "dsa4-q1",
      question: ["1. Why is inserting at the END of an array-based set slower than inserting at the end of a plain array?"],
      options: [
        { label: ["The set must first scan all N items to confirm the value is not already present (N + 1 steps)."], correct: true },
        { label: ["Because sets sort every item from largest to smallest on every insert."], correct: false },
        { label: ["Because sets copy all items to disk before adding one."], correct: false },
      ],
      explanation: "A single extra rule (no duplicates) forces a uniqueness check before every insert; Python uses hashing to make that check O(1) average.",
    },
    {
      id: "dsa4-q2",
      question: ["2. Compare the three duplicate-check strategies: nested loops vs sorting vs hash set."],
      options: [
        { label: ["O(n^2) time / O(1) space · O(n log n) time / O(log n) space · O(n) time / O(n) space."], correct: true },
        { label: ["All three use O(n) time and O(1) space."], correct: false },
        { label: ["Sorting is O(1) time and hash sets are O(n^2) time."], correct: false },
      ],
      explanation: "Hash sets trade extra memory for O(n) speed; sorting balances both; nested loops save memory at O(n^2) time cost.",
    },
    {
      id: "dsa4-q3",
      question: ["3. With 4 horseshoe colors ", { code: "[1, 7, 3, 3]" }, ", what does ", { code: "4 - len(set(colors))" }, " return?"],
      options: [
        { label: [{ code: "1" }, " (3 unique colors, so 1 replacement needed)."], correct: true },
        { label: [{ code: "3" }], correct: false },
        { label: [{ code: "0" }], correct: false },
      ],
      explanation: "set([1, 7, 3, 3]) has length 3, so 4 - 3 = 1 new color is required.",
    },
    {
      id: "dsa4-q4",
      question: ["4. For distinct-character parity, what does ", { code: "len(set(username)) % 2 == 0" }, " test?"],
      options: [
        { label: ["Whether the number of UNIQUE characters is even."], correct: true },
        { label: ["Whether the total length of the string is even."], correct: false },
        { label: ["Whether every character appears twice."], correct: false },
      ],
      explanation: "Converting to a set removes duplicate letters before checking % 2 == 0.",
    },
  ],
  checklistItems: [
    { id: "dsa4-rule", label: ["Compare array-based set insertion (N + 1) vs Python hash-set lookup (O(1) avg)."] },
    { id: "dsa4-228a", label: ["Solve CF 228A (Horseshoe, 800) using 4 - len(set(colors))."] },
    { id: "dsa4-236a", label: ["Solve CF 236A (Boy or Girl, 800) using distinct character parity."] },
    { id: "dsa4-217", label: ["Solve LC #217 (Contains Duplicate, Easy) and compare its time/space trade-off."] },
    { id: "dsa4-recall-ts", label: ["Re-solve LC #1 (Two Sum) from a blank file without notes."] },
    { id: "dsa4-tests", label: ["Pass python projects/dsa-04/check_dsa04.py cleanly."] },
  ],
  recapBullets: [
    { lead: [{ strong: "Uniqueness Has a Cost" }], body: ["An array-based set takes N + 1 steps to append because it searches first. Python's hash set makes that check O(1) average."] },
    { lead: [{ strong: "Time vs Space" }], body: ["Pick O(n) / O(n) seen set for speed, O(n log n) sort for balance, or O(n^2) nested loops when memory is tiny."] },
    { lead: [{ strong: "Deduplication" }], body: ["Use ", { code: "len(set(items))" }, " whenever you only care how many distinct values exist."] },
    { lead: [{ strong: "Early Exit" }], body: ["Check ", { code: "if value in seen: return True" }, " so duplicate checks stop on the first repeat."] },
  ],
};
