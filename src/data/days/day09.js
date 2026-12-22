export default {
  slug: "day-09-for-loops-slicing-big-o-dsa",
  dayNumber: 9,
  track: "python",
  pageTitle: "Day 9: for Loops, Slicing [start:stop:step], Big-O & #217 Contains Duplicate",
  description:
    "Combine Python for loops, range(), string iteration, and slicing ([start:stop:step]) with Palindrome Checker — then launch DSA Day 1 with Big-O complexity, list vs set vs dict lookups, and LeetCode #217.",
  shortNavLabel: "09 · for, Slicing & Big-O",
  hubTitle: "Python + DSA Day 1 · for Loops, Slicing, Big-O & #217",
  hubSummary:
    "Master range() loops, string slicing, and Palindrome Checker, then learn Big-O growth, list/set/dict lookup speed, and LeetCode #217.",
  keywords: [
    "for", "loop", "range", "string iteration", "slicing", "start", "stop", "step",
    "palindrome", "DSA", "Big-O", "O(1)", "O(log n)", "O(n)", "O(n log n)", "O(n^2)",
    "list", "set", "dict", "hash", "lookup", "leetcode", "217", "contains duplicate",
  ],
  metaChips: [
    { label: "DAY 09 · PY + DSA 01", tone: "blue" },
    { label: "~2.25H SESSION" },
    { label: "4 FIGURES · 2 LABS" },
  ],
  heroHeading: ["for Loops, Slicing & DSA Day 1: Big-O + #217"],
  heroLead: [
    "Part 1 covers Python for loops, range(), string iteration, slicing ([start:stop:step]), and a Palindrome Checker. Part 2 starts DSA Day 1 with Big-O complexity, list/set/dict lookup speed, and LeetCode #217 Contains Duplicate.",
  ],
  dividerLabel: "PART 01 · PYTHON LOOPS & SLICING",
  outline: [
    { href: "#for-loops", sideLabel: "01 · for Loops & range()", pillLabel: "01 for", search: "for range step iteration string" },
    { href: "#slicing", sideLabel: "02 · Slicing & Palindrome", pillLabel: "02 Slicing", search: "slice start stop step reverse palindrome" },
    { href: "#big-o", sideLabel: "03 · Big-O & list/set/dict", pillLabel: "03 Big-O", search: "complexity O(1) O(log n) O(n) O(n^2) hash lookup" },
    { href: "#contains-duplicate", sideLabel: "04 · #217 Contains Duplicate", pillLabel: "04 #217", search: "leetcode 217 duplicate brute set" },
    { href: "#practice", sideLabel: "05 · Quiz & Checklist", pillLabel: "05 Quiz" },
  ],
  cmdPlaceholder: "Jump to for loops, range, slicing, palindrome, Big-O, set lookup or #217",
  quizTitle: "Quick Quiz & Day 9 Checklist",
  quizSectionNum: "05",
  quizQuestions: [
    {
      id: "d9-q1",
      question: ["1. What sequence does ", { code: "list(range(2, 10, 3))" }, " produce?"],
      options: [
        { label: [{ code: "[2, 5, 8]" }], correct: true },
        { label: [{ code: "[2, 5, 8, 10]" }], correct: false },
        { label: [{ code: "[3, 6, 9]" }], correct: false },
      ],
      explanation: "range(start, stop, step) starts at 2, steps by 3, and excludes stop (10), yielding 2, 5, and 8.",
    },
    {
      id: "d9-q2",
      question: ["2. For ", { code: 's = "bicycle"' }, ", what does ", { code: "s[::-2]" }, " evaluate to?"],
      options: [
        { label: [{ code: "'elcycib'" }], correct: false },
        { label: [{ code: "'eccb'" }], correct: true },
        { label: [{ code: "'bcl'" }], correct: false },
      ],
      explanation: "A step of -2 starts at the end ('e') and walks left taking every second character: e, c, c, b.",
    },
    {
      id: "d9-q3",
      question: ["3. What is the average-case membership check (", { code: "x in container" }, ") complexity for a Python ", { code: "set" }, " or ", { code: "dict" }, "?"],
      options: [
        { label: [{ code: "O(1)" }, " average (hash lookup)"], correct: true },
        { label: [{ code: "O(n)" }, " linear scan"], correct: false },
        { label: [{ code: "O(n^2)" }, " nested scan"], correct: false },
      ],
      explanation: "Sets and dicts use hash tables, jumping straight to a bucket in O(1) average time instead of scanning every item like a list.",
    },
    {
      id: "d9-q4",
      question: ["4. If ", { code: "contains_duplicate_brute" }, " checks ", { code: "i < j" }, " pairs on a unique list of length ", { code: "100" }, ", how many comparisons does it perform?"],
      options: [
        { label: [{ code: "100" }, " comparisons"], correct: false },
        { label: [{ code: "4,950" }, " comparisons (still ", { code: "O(n^2)" }, ")"], correct: true },
        { label: [{ code: "7" }, " comparisons (", { code: "O(log n)" }, ")"], correct: false },
      ],
      explanation: "n(n - 1) / 2 = 100 * 99 / 2 = 4,950. Dropping constants and lower-order terms still leaves O(n^2).",
    },
    {
      id: "d9-q5",
      question: ["5. What trade-off makes the ", { code: "O(n)" }, " ", { code: "set" }, " solution for #217 faster than brute force?"],
      options: [
        { label: ["It uses ", { code: "O(n)" }, " extra memory (", { code: "seen" }, ") to avoid re-scanning earlier elements."], correct: true },
        { label: ["It sorts the list in place in ", { code: "O(1)" }, " time."], correct: false },
        { label: ["It stops halfway through the list even when there are no duplicates."], correct: false },
      ],
      explanation: "Storing visited numbers in a hash set trades O(n) space for O(1) average lookups, turning O(n^2) time into O(n).",
    },
  ],
  checklistItems: [
    { id: "d9-for", label: ["Write for loops with range(start, stop, step) and direct string iteration."] },
    { id: "d9-slice", label: ["Predict positive, negative, and step slices [start:stop:step] on 'bicycle'."] },
    { id: "d9-pal", label: ["Run palindrome_checker.py comparing [::-1] slicing vs half-length loop."] },
    { id: "d9-bigo", label: ["Explain O(1), O(log n), O(n), O(n log n), O(n^2) and list vs set vs dict lookups."] },
    { id: "d9-217", label: ["Solve #217 Contains Duplicate with brute force + set and pass check_day09.py."] },
  ],
  recapBullets: [
    { lead: [{ strong: "Half-Open Ranges" }], body: ["Both ", { code: "range(start, stop, step)" }, " and ", { code: "s[start:stop:step]" }, " include ", { code: "start" }, " and exclude ", { code: "stop" }, ", so slice length equals ", { code: "stop - start" }, "."] },
    { lead: [{ strong: "Palindrome Patterns" }], body: ["Clean input once with ", { code: ".casefold()" }, " and ", { code: ".isalnum()" }, "; compare ", { code: "s == s[::-1]" }, " (allocates reversed copy) vs an index loop (O(1) extra work)."] },
    { lead: [{ strong: "Big-O Growth" }], body: ["Big-O tracks growth trajectory as n scales, dropping constant factors (2n and 4n are both O(n), overtaken eventually by n^2)."] },
    { lead: [{ strong: "#217 Trade-off" }], body: ["Trading ", { code: "O(n)" }, " space for a Python ", { code: "set" }, " cuts worst-case duplicate checks at n=100 from 4,950 down to 100."] },
  ],
};
