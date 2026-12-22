export default {
  slug: "dsa-01-big-o-contains-duplicate",
  dayNumber: 1,
  track: "dsa",
  contentFolder: "dsa",
  contentFile: "dsa01",
  pageTitle: "DSA 01: Big-O Complexity, Lookups & Duplicate Detection",
  description:
    "Measure step growth with Big-O notation (O(1), O(log n), O(n), O(n log n), O(n^2)), compare list vs set vs dict lookups, and detect duplicates in O(n) using hash sets.",
  shortNavLabel: "01 · Big-O & Duplicate Detection",
  hubTitle: "Big-O Complexity, Container Lookups & Duplicate Detection",
  hubSummary:
    "Compare O(1) through O(n^2) growth curves, master list vs set vs dict lookup speeds, and turn duplicate checks from O(n^2) into O(n) with a set.",
  keywords: [
    "DSA", "Big-O", "O(1)", "O(log n)", "O(n)", "O(n log n)", "O(n^2)",
    "list", "set", "dict", "hash", "lookup", "leetcode", "217", "contains duplicate",
  ],
  metaChips: [
    { label: "DSA 01 · BIG-O", tone: "blue" },
    { label: "~1.25H SESSION" },
    { label: "2 FIGURES · 1 LAB" },
  ],
  heroHeading: ["Big-O Complexity, Lookups & Duplicate Detection"],
  heroLead: [
    "Measure how step counts scale as n grows, compare average-case Python list vs set vs dict lookup speed, and replace O(n^2) pair scans with O(n) hash-set detection.",
  ],
  dividerLabel: "ARRAYS & HASHING · MODULE 01",
  outline: [
    { href: "#big-o", sideLabel: "01 · Big-O & Container Lookups", pillLabel: "01 Big-O", search: "complexity O(1) O(log n) O(n) O(n^2) hash lookup" },
    { href: "#contains-duplicate", sideLabel: "02 · Duplicate Detection with Sets", pillLabel: "02 Hash Sets", search: "leetcode 217 duplicate brute set" },
    { href: "#practice", sideLabel: "03 · Quiz & Checklist", pillLabel: "03 Quiz" },
  ],
  cmdPlaceholder: "Jump to Big-O, O(1), O(n^2), list vs set vs dict or duplicate detection",
  quizTitle: "Quick Quiz & DSA 01 Checklist",
  quizSectionNum: "03",
  quizQuestions: [
    {
      id: "dsa1-q1",
      question: ["1. What is the average-case membership check (", { code: "x in container" }, ") complexity for a Python ", { code: "set" }, " or ", { code: "dict" }, "?"],
      options: [
        { label: [{ code: "O(1)" }, " average (hash lookup)"], correct: true },
        { label: [{ code: "O(n)" }, " linear scan"], correct: false },
        { label: [{ code: "O(n^2)" }, " nested scan"], correct: false },
      ],
      explanation: "Sets and dicts use hash tables, jumping straight to a bucket in O(1) average time instead of scanning every item like a list.",
    },
    {
      id: "dsa1-q2",
      question: ["2. If ", { code: "contains_duplicate_brute" }, " checks ", { code: "i < j" }, " pairs on a unique list of length ", { code: "100" }, ", how many comparisons does it perform?"],
      options: [
        { label: [{ code: "100" }, " comparisons"], correct: false },
        { label: [{ code: "4,950" }, " comparisons (still ", { code: "O(n^2)" }, ")"], correct: true },
        { label: [{ code: "7" }, " comparisons (", { code: "O(log n)" }, ")"], correct: false },
      ],
      explanation: "n(n - 1) / 2 = 100 * 99 / 2 = 4,950. Dropping constants and lower-order terms still leaves O(n^2).",
    },
    {
      id: "dsa1-q3",
      question: ["3. What trade-off makes the ", { code: "O(n)" }, " ", { code: "set" }, " solution for #217 faster than brute force?"],
      options: [
        { label: ["It uses ", { code: "O(n)" }, " extra memory (", { code: "seen" }, ") to avoid re-scanning earlier elements."], correct: true },
        { label: ["It sorts the list in place in ", { code: "O(1)" }, " time."], correct: false },
        { label: ["It stops halfway through the list even when there are no duplicates."], correct: false },
      ],
      explanation: "Storing visited numbers in a hash set trades O(n) space for O(1) average lookups, turning O(n^2) time into O(n).",
    },
  ],
  checklistItems: [
    { id: "dsa1-bigo", label: ["Explain O(1), O(log n), O(n), O(n log n), O(n^2) with concrete examples."] },
    { id: "dsa1-lookup", label: ["Compare list vs set vs dict lookup and insertion speeds."] },
    { id: "dsa1-217", label: ["Solve #217 Contains Duplicate with brute force + set and pass check_dsa01.py."] },
  ],
  recapBullets: [
    { lead: [{ strong: "Big-O Growth" }], body: ["Big-O tracks growth trajectory as n scales, dropping constant factors (2n and 4n are both O(n), overtaken eventually by n^2)."] },
    { lead: [{ strong: "Lookup Speed" }], body: [{ code: "list" }, " scans in ", { code: "O(n)" }, "; ", { code: "set" }, " and ", { code: "dict" }, " keys hash in ", { code: "O(1)" }, " average time."] },
    { lead: [{ strong: "#217 Trade-off" }], body: ["Trading ", { code: "O(n)" }, " space for a Python ", { code: "set" }, " cuts worst-case duplicate checks at n=100 from 4,950 down to 100."] },
  ],
};
