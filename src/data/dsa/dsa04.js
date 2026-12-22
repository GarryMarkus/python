export default {
  slug: "dsa-04-set-uniqueness-duplicates",
  dayNumber: 4,
  track: "dsa",
  contentFolder: "dsa",
  contentFile: "dsa04",
  pageTitle: "DSA 04: Set Uniqueness & Duplicate Detection",
  description:
    "Use Python sets to deduplicate values, check parity of distinct characters, and detect duplicate integers in O(n) average time.",
  shortNavLabel: "04 · Set Uniqueness & Duplicates",
  hubTitle: "Set Uniqueness & Duplicate Detection",
  hubSummary:
    "Paired with Python Day 12 (sets & tuples) · Sat 2026-12-26 AM: deduplicate items with set(), test distinct-count parity, and detect duplicates in O(n).",
  keywords: [
    "DSA", "set", "uniqueness", "distinct", "parity", "duplicate",
    "codeforces", "228A", "horseshoe", "236A", "boy or girl",
    "leetcode", "217", "contains duplicate", "2026-12-26",
  ],
  metaChips: [
    { label: "DSA 04 · SAT DEC 26", tone: "blue" },
    { label: "~45M–1H · AM ONLY" },
    { label: "PAIRED: DAY 12" },
  ],
  heroHeading: ["Set Uniqueness & Duplicate Detection"],
  heroLead: [
    "Paired with Python Day 12 (sets & tuples) for Sat 2026-12-26 (AM only). Turn duplicates and distinct-item counting into crisp O(n) solutions using Python sets.",
  ],
  dividerLabel: "HABIT-FIRST DSA · SAT 2026-12-26",
  outline: [
    { href: "#distinct-counting", sideLabel: "01 · Deduplicating with set()", pillLabel: "01 Unique Sets", search: "228A horseshoe 236A boy or girl distinct set parity" },
    { href: "#duplicate-detection", sideLabel: "02 · Duplicate Detection (O(n))", pillLabel: "02 Duplicates", search: "217 contains duplicate seen set" },
    { href: "#practice", sideLabel: "03 · Quiz & Checklist", pillLabel: "03 Quiz" },
  ],
  cmdPlaceholder: "Jump to set uniqueness, distinct count, parity or duplicate detection",
  quizTitle: "Quick Quiz & DSA 04 Checklist",
  quizSectionNum: "03",
  quizQuestions: [
    {
      id: "dsa4-q1",
      question: ["1. With 4 horseshoe colors ", { code: "[1, 7, 3, 3]" }, ", what does ", { code: "4 - len(set(colors))" }, " return?"],
      options: [
        { label: [{ code: "1" }, " (3 unique colors, so 1 replacement needed)."], correct: true },
        { label: [{ code: "3" }], correct: false },
        { label: [{ code: "0" }], correct: false },
      ],
      explanation: "set([1, 7, 3, 3]) has length 3, so 4 - 3 = 1 new color is required.",
    },
    {
      id: "dsa4-q2",
      question: ["2. For distinct-character parity, what does ", { code: "len(set(username)) % 2 == 0" }, " test?"],
      options: [
        { label: ["Whether the number of UNIQUE characters is even."], correct: true },
        { label: ["Whether the total length of the string is even."], correct: false },
        { label: ["Whether every character appears twice."], correct: false },
      ],
      explanation: "Converting to a set removes duplicate letters before checking % 2 == 0.",
    },
    {
      id: "dsa4-q3",
      question: ["3. Why use a ", { code: "set" }, " instead of a ", { code: "dict" }, " when checking for any duplicate integer?"],
      options: [
        { label: ["We only need O(1) membership (seen or not), not an index or count."], correct: true },
        { label: ["Because sets use less code than lists and sort numbers automatically."], correct: false },
        { label: ["Because dicts cannot store integers as keys."], correct: false },
      ],
      explanation: "A seen set tracks presence cleanly in O(1) average lookup and O(n) space.",
    },
  ],
  checklistItems: [
    { id: "dsa4-228a", label: ["Solve CF 228A (Horseshoe, 800) using 4 - len(set(colors))."] },
    { id: "dsa4-236a", label: ["Solve CF 236A (Boy or Girl, 800) using distinct character parity."] },
    { id: "dsa4-217", label: ["Solve LC #217 (Contains Duplicate, Easy) with a seen set and pass check_dsa04.py."] },
  ],
  recapBullets: [
    { lead: [{ strong: "Deduplication" }], body: ["Use ", { code: "len(set(items))" }, " whenever you only care how many distinct values exist."] },
    { lead: [{ strong: "Early Exit" }], body: ["Loop and check ", { code: "if x in seen: return True" }, " so duplicates stop as early as possible."] },
    { lead: [{ strong: "Space Trade-off" }], body: ["Storing visited elements trades ", { code: "O(n)" }, " memory for ", { code: "O(1)" }, " average membership tests."] },
  ],
};
