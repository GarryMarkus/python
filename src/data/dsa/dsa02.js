export default {
  slug: "dsa-02-1d-list-indexing-counting",
  dayNumber: 2,
  track: "dsa",
  contentFolder: "dsa",
  contentFile: "dsa02",
  pageTitle: "DSA 02: 1D List Indexing & Counting",
  description:
    "Practice 1D list row summing, threshold comparisons, 1-based cutoff indexing, and positive-value guards. (2D grid movement deferred to Week 3.)",
  shortNavLabel: "02 · 1D Indexing & Counting",
  hubTitle: "1D List Indexing & Counting",
  hubSummary:
    "Paired with Python Day 10 (lists & comprehensions) · Wed 2026-12-23 half-day: row sums, 1-based threshold indexing, and positive guards (2D grids deferred to Week 3).",
  keywords: [
    "DSA", "1D list", "indexing", "counting", "threshold", "row sum",
    "codeforces", "231A", "team", "158A", "next round", "263A", "deferred",
    "2026-12-23",
  ],
  metaChips: [
    { label: "DSA 02 · WED DEC 23", tone: "blue" },
    { label: "~45M–1H · HALF-DAY" },
    { label: "PAIRED: DAY 10" },
  ],
  heroHeading: ["1D List Indexing & Counting"],
  heroLead: [
    "Paired with Python Day 10 (lists & comprehensions) for Wed 2026-12-23. Focus cleanly on 1D list indexing, row summing, and threshold guards — with 2D grid distance deferred to Week 3.",
  ],
  dividerLabel: "HABIT-FIRST DSA · WED 2026-12-23",
  outline: [
    { href: "#row-counting", sideLabel: "01 · Row Sums & Counting", pillLabel: "01 Counting", search: "231A team sum votes list comprehension" },
    { href: "#threshold-index", sideLabel: "02 · 1-Based Cutoff Indexing", pillLabel: "02 Indexing", search: "158A next round cutoff k-1 positive guard" },
    { href: "#practice", sideLabel: "03 · Quiz & Checklist", pillLabel: "03 Quiz" },
  ],
  cmdPlaceholder: "Jump to row summing, 1-based indexing, cutoff guard or deferred 2D notes",
  quizTitle: "Quick Quiz & DSA 02 Checklist",
  quizSectionNum: "03",
  quizQuestions: [
    {
      id: "dsa2-q1",
      question: ["1. How do you access the ", { code: "k" }, "-th contestant's score (1-based) in a 0-indexed Python list ", { code: "scores" }, "?"],
      options: [
        { label: [{ code: "scores[k - 1]" }], correct: true },
        { label: [{ code: "scores[k]" }], correct: false },
        { label: [{ code: "scores[k + 1]" }], correct: false },
      ],
      explanation: "Python lists start at index 0, so the 1st item is scores[0] and the k-th item is scores[k - 1].",
    },
    {
      id: "dsa2-q2",
      question: ["2. In ", { code: "count_advancing([0, 0, 0, 0], 2)" }, ", why is the answer ", { code: "0" }, " instead of ", { code: "4" }, "?"],
      options: [
        { label: ["Because advancing scores must be strictly positive (", { code: "score > 0" }, "), not just ", { code: ">= cutoff" }, "."], correct: true },
        { label: ["Because zero cannot be compared with ", { code: ">=" }, " in Python."], correct: false },
        { label: ["Because ", { code: "k = 2" }, " skips the first two entries."], correct: false },
      ],
      explanation: "The positive guard prevents zero scores from advancing even when the k-th score itself is 0.",
    },
    {
      id: "dsa2-q3",
      question: ["3. Which one-line generator sums rows with at least 2 confident teammates?"],
      options: [
        { label: [{ code: "sum(1 for votes in rows if sum(votes) >= 2)" }], correct: true },
        { label: [{ code: "sum(votes for votes in rows)" }], correct: false },
        { label: [{ code: "len(rows) // 2" }], correct: false },
      ],
      explanation: "Counting 1 for each row whose sum(votes) >= 2 keeps the logic readable and O(n).",
    },
  ],
  checklistItems: [
    { id: "dsa2-231a", label: ["Solve CF 231A (Team, 800) by summing each 3-vote row."] },
    { id: "dsa2-158a", label: ["Solve CF 158A (Next Round, 800) with scores[k - 1] and score > 0."] },
    { id: "dsa2-tests", label: ["Pass python projects/dsa-02/check_dsa02.py cleanly."] },
  ],
  recapBullets: [
    { lead: [{ strong: "Row Counting" }], body: ["Use ", { code: "sum(1 for row in rows if sum(row) >= 2)" }, " to tally matching rows cleanly."] },
    { lead: [{ strong: "1-Based Indexing" }], body: ["Convert 1-based position ", { code: "k" }, " to ", { code: "scores[k - 1]" }, " and guard bounds."] },
    { lead: [{ strong: "Recovery & Week 3" }], body: ["Thu 2026-12-24 is a full recovery day (0h / 0m). 2D grid distance (CF 263A) is deferred to Week 3."] },
  ],
};
