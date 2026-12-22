export default {
  slug: "dsa-02-1d-list-indexing-counting",
  dayNumber: 2,
  track: "dsa",
  contentFolder: "dsa",
  contentFile: "dsa02",
  pageTitle: "DSA 02: List Indexing",
  description:
    "Understand how contiguous memory gives lists O(1) index reading vs O(n) linear search and shifting, then practice 1D row counting and 1-based cutoff indexing.",
  shortNavLabel: "02 · List Indexing",
  hubTitle: "List Indexing",
  hubSummary:
    "Contiguous memory, O(1) read vs O(n) scan & shift, 1-based cutoffs, and row counting.",
  keywords: [
    "DSA", "array", "list", "memory address", "contiguous", "0-based", "1-based",
    "linear search", "insertion", "deletion", "counting", "threshold", "row sum",
    "codeforces", "231A", "team", "158A", "next round", "263A", "deferred", "2026-12-23",
  ],
  metaChips: [
    { label: "DSA 02 · LISTS", tone: "blue" },
    { label: "~45M–1H SESSION" },
    { label: "4 FIGURES · 2 LABS" },
  ],
  heroHeading: ["List Indexing"],
  heroLead: [
    "Paired with Day 10 (lists & comprehensions) · Wed Dec 23. See why arrays read any index in one step, why searching and shifting cost O(n), and apply those rules to 1D row counting and cutoff problems.",
  ],
  dividerLabel: "DSA · MODULE 02",
  outline: [
    { href: "#memory-reading", sideLabel: "01 · Memory & O(1) Reading", pillLabel: "01 Reading", search: "memory address contiguous index jump O(1)" },
    { href: "#search-shift", sideLabel: "02 · Search & Shift Costs", pillLabel: "02 Search", search: "linear search insert delete shift beginning end O(n)" },
    { href: "#row-counting", sideLabel: "03 · Row Counting", pillLabel: "03 Counting", search: "231A team sum votes list comprehension" },
    { href: "#threshold-index", sideLabel: "04 · Cutoff Indexing", pillLabel: "04 Cutoffs", search: "158A next round cutoff k-1 positive guard" },
    { href: "#extra-practice", sideLabel: "05 · Practice Drills", pillLabel: "05 Drills", search: "100 elements steps count apples exercises" },
    { href: "#practice", sideLabel: "06 · Quiz & Checklist", pillLabel: "06 Quiz" },
  ],
  cmdPlaceholder: "Jump to memory addresses, O(1) reading, linear search, cutoffs or drills",
  quizTitle: "Quick Quiz & DSA 02 Checklist",
  quizSectionNum: "06",
  quizQuestions: [
    {
      id: "dsa2-q1",
      question: ["1. Why can a computer read index ", { code: "3" }, " of an array in just ", { code: "1" }, " step?"],
      options: [
        { label: ["Cells sit in contiguous memory, so it jumps directly to ", { code: "start_address + 3" }, "."], correct: true },
        { label: ["It scans indexes 0, 1, 2 first in parallel using 3 CPUs."], correct: false },
        { label: ["It sorts the array alphabetically every time you read."], correct: false },
      ],
      explanation: "Knowing the starting address lets the computer compute any element's exact memory address with one addition.",
    },
    {
      id: "dsa2-q2",
      question: ["2. For an array of 100 elements, how many steps does inserting a new element at index ", { code: "0" }, " take vs appending at the end?"],
      options: [
        { label: ["101 steps at the beginning (shift 100 + insert 1) vs 1 step at the end."], correct: true },
        { label: ["1 step at the beginning vs 100 steps at the end."], correct: false },
        { label: ["Both always take 50 steps."], correct: false },
      ],
      explanation: "Inserting at index 0 forces every existing item to shift one cell right before writing the new item.",
    },
    {
      id: "dsa2-q3",
      question: ["3. How do you access the ", { code: "k" }, "-th contestant's score (1-based) in a 0-indexed Python list ", { code: "scores" }, "?"],
      options: [
        { label: [{ code: "scores[k - 1]" }], correct: true },
        { label: [{ code: "scores[k]" }], correct: false },
        { label: [{ code: "scores[k + 1]" }], correct: false },
      ],
      explanation: "Python lists start at index 0, so the 1st item is scores[0] and the k-th item is scores[k - 1].",
    },
    {
      id: "dsa2-q4",
      question: ["4. In ", { code: "count_advancing([0, 0, 0, 0], 2)" }, ", why is the answer ", { code: "0" }, " instead of ", { code: "4" }, "?"],
      options: [
        { label: ["Because advancing scores must be strictly positive (", { code: "score > 0" }, "), not just ", { code: ">= cutoff" }, "."], correct: true },
        { label: ["Because zero cannot be compared with ", { code: ">=" }, " in Python."], correct: false },
        { label: ["Because ", { code: "k = 2" }, " skips the first two entries."], correct: false },
      ],
      explanation: "The positive guard prevents zero scores from advancing even when the k-th score itself is 0.",
    },
  ],
  checklistItems: [
    { id: "dsa2-mem", label: ["Trace how start_address + index locates any cell in O(1)."] },
    { id: "dsa2-ops", label: ["Predict step counts for read, search, insert, and delete on a 100-item list."] },
    { id: "dsa2-231a", label: ["Solve CF 231A (Team, 800) by summing each 3-vote row."] },
    { id: "dsa2-158a", label: ["Solve CF 158A (Next Round, 800) with scores[k - 1] and score > 0."] },
    { id: "dsa2-tests", label: ["Pass python projects/dsa-02/check_dsa02.py cleanly."] },
  ],
  recapBullets: [
    { lead: [{ strong: "O(1) Reading" }], body: ["Contiguous memory lets Python jump straight to index i via simple addition from the starting address."] },
    { lead: [{ strong: "O(n) Scanning & Shifting" }], body: ["Linear search checks cells one by one; inserting/deleting at index 0 shifts remaining items."] },
    { lead: [{ strong: "1-Based Cutoffs" }], body: ["Convert 1-based position k to ", { code: "scores[k - 1]" }, " and add explicit guards like ", { code: "score > 0" }, "."] },
    { lead: [{ strong: "Recovery & Week 3" }], body: ["Thu 2026-12-24 is a full recovery day (0h / 0m). 2D grid distance (CF 263A) is deferred to Week 3."] },
  ],
};
