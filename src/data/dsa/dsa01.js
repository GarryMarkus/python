export default {
  slug: "dsa-01-plain-english-complexity",
  dayNumber: 1,
  track: "dsa",
  contentFolder: "dsa",
  contentFile: "dsa01",
  pageTitle: "DSA 01: Plain-English Approach & O(1) vs O(n) Checks",
  description:
    "Build the habit of explaining your approach in plain English before coding, check O(1) vs O(n) step cost, and practice parity checks and string abbreviation.",
  shortNavLabel: "01 · Plain-English & O(1) vs O(n)",
  hubTitle: "Plain-English Approach & O(1) vs O(n) Checks",
  hubSummary:
    "Paired with Python Day 09 (for loops & slicing) · Tue 2026-12-22 half-day: reason through edge cases in plain English and contrast O(1) math with O(n) string work.",
  keywords: [
    "DSA", "plain English", "O(1)", "O(n)", "parity", "edge cases",
    "string slicing", "codeforces", "4A", "watermelon", "71A", "way too long words",
    "2026-12-22",
  ],
  metaChips: [
    { label: "DSA 01 · TUE DEC 22", tone: "blue" },
    { label: "~45M–1H · HALF-DAY" },
    { label: "PAIRED: DAY 09" },
  ],
  heroHeading: ["Plain-English Approach & O(1) vs O(n) Checks"],
  heroLead: [
    "Paired with Python Day 09 (for loops & string slicing) for Tue 2026-12-22. Write the approach in plain English first, identify edge cases, and spot O(1) math checks vs O(n) string scans.",
  ],
  dividerLabel: "HABIT-FIRST DSA · TUE 2026-12-22",
  outline: [
    { href: "#approach", sideLabel: "01 · Plain-English & Complexity", pillLabel: "01 Approach", search: "plain english O(1) O(n) steps edge cases" },
    { href: "#parity-check", sideLabel: "02 · Parity & Boundary Checks", pillLabel: "02 Parity", search: "4A watermelon even edge case 2" },
    { href: "#string-abbrev", sideLabel: "03 · Length & String Slicing", pillLabel: "03 Strings", search: "71A way too long words slicing abbreviate" },
    { href: "#practice", sideLabel: "04 · Quiz & Checklist", pillLabel: "04 Quiz" },
  ],
  cmdPlaceholder: "Jump to plain English, O(1) vs O(n), parity checks or string abbreviation",
  quizTitle: "Quick Quiz & DSA 01 Checklist",
  quizSectionNum: "04",
  quizQuestions: [
    {
      id: "dsa1-q1",
      question: ["1. Why does ", { code: "can_split_watermelon(2)" }, " return ", { code: "False" }, " even though ", { code: "2 % 2 == 0" }, "?"],
      options: [
        { label: ["Because the only positive split is ", { code: "1 + 1" }, ", and neither part is even."], correct: true },
        { label: ["Because Python treats ", { code: "2" }, " as an odd integer."], correct: false },
        { label: ["Because modulo ", { code: "%" }, " fails on numbers below 4."], correct: false },
      ],
      explanation: "Checking weight > 2 catches the smallest even boundary before testing weight % 2 == 0.",
    },
    {
      id: "dsa1-q2",
      question: ["2. For a word of length ", { code: "10" }, ", what should the abbreviation rule return?"],
      options: [
        { label: ["The original word unchanged (only strictly longer than 10 is shortened)."], correct: true },
        { label: ["First letter + ", { code: "8" }, " + last letter."], correct: false },
        { label: ["An empty string."], correct: false },
      ],
      explanation: "Boundary check: len(word) <= 10 keeps the word intact; length 11 becomes first + '9' + last.",
    },
    {
      id: "dsa1-q3",
      question: ["3. How do the time complexities of parity checking vs abbreviating a word of length ", { code: "n" }, " compare?"],
      options: [
        { label: [{ code: "O(1)" }, " math check vs ", { code: "O(n)" }, " string read/length/slice work."], correct: true },
        { label: ["Both are always ", { code: "O(n^2)" }, "."], correct: false },
        { label: ["Both are ", { code: "O(log n)" }, "."], correct: false },
      ],
      explanation: "A single comparison and modulo runs in constant O(1) time; reading a word scales linearly with its length n.",
    },
  ],
  checklistItems: [
    { id: "dsa1-english", label: ["Write a 2-sentence plain-English plan and one edge case before coding each problem."] },
    { id: "dsa1-4a", label: ["Solve CF 4A (Watermelon, 800) with the w > 2 guard."] },
    { id: "dsa1-71a", label: ["Solve CF 71A (Way Too Long Words, 800) using indexing and len()."] },
    { id: "dsa1-tests", label: ["Pass python projects/dsa-01/check_dsa01.py cleanly."] },
  ],
  recapBullets: [
    { lead: [{ strong: "Plain English First" }], body: ["State the rule and test the smallest tricky input before touching the keyboard."] },
    { lead: [{ strong: "O(1) Parity" }], body: ["Check ", { code: "weight > 2 and weight % 2 == 0" }, " to avoid the ", { code: "w = 2" }, " trap."] },
    { lead: [{ strong: "O(n) String Check" }], body: ["Keep words with ", { code: "len(w) <= 10" }, "; otherwise format ", { code: "f'{w[0]}{len(w)-2}{w[-1]}'" }, "."] },
  ],
};
