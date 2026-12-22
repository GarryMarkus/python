export default {
  slug: "day-09-for-loops-slicing",
  dayNumber: 9,
  track: "python",
  pageTitle: "Day 9: for Loops, range(), String Iteration & Slicing [start:stop:step]",
  description:
    "Master Python for loops, range(start, stop, step), direct string iteration, and slicing ([start:stop:step]) with a Palindrome Checker script.",
  shortNavLabel: "09 · for Loops & Slicing",
  hubTitle: "for Loops, range() & String Slicing ([start:stop:step])",
  hubSummary:
    "Walk sequences cleanly with for and range(), predict positive and negative slices, and build a Palindrome Checker.",
  keywords: [
    "for", "loop", "range", "string iteration", "slicing", "start", "stop", "step",
    "palindrome", "negative index", "reverse",
  ],
  metaChips: [
    { label: "DAY 09 · LOOPS", tone: "blue" },
    { label: "~1.0H SESSION" },
    { label: "2 FIGURES · 1 LAB" },
  ],
  heroHeading: ["for Loops, range() & Slicing ([start:stop:step])"],
  heroLead: [
    "Use for loops and range() for predictable iteration, slice strings cleanly using half-open [start:stop:step] bounds, and build a Palindrome Checker script.",
  ],
  dividerLabel: "PART 01 · FOR LOOPS & SLICING",
  outline: [
    { href: "#for-loops", sideLabel: "01 · for Loops & range()", pillLabel: "01 for", search: "for range step iteration string" },
    { href: "#slicing", sideLabel: "02 · Slicing & Palindrome", pillLabel: "02 Slicing", search: "slice start stop step reverse palindrome" },
    { href: "#practice", sideLabel: "03 · Quiz & Checklist", pillLabel: "03 Quiz" },
  ],
  cmdPlaceholder: "Jump to for loops, range, slicing, step or palindrome",
  quizTitle: "Quick Quiz & Day 9 Checklist",
  quizSectionNum: "03",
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
      question: ["3. Why does ", { code: "s[:3] + s[3:]" }, " always reconstruct ", { code: "s" }, " without duplicating or skipping a character?"],
      options: [
        { label: ["Because slices are half-open: ", { code: "stop" }, " is excluded from the first half and included as ", { code: "start" }, " in the second."], correct: true },
        { label: ["Because Python automatically deduplicates overlapping characters."], correct: false },
        { label: ["Because index 3 is skipped in both halves."], correct: false },
      ],
      explanation: "Half-open intervals [0, 3) and [3, len(s)) partition any sequence cleanly at index 3.",
    },
  ],
  checklistItems: [
    { id: "d9-for", label: ["Write for loops with range(start, stop, step) and direct string iteration."] },
    { id: "d9-slice", label: ["Predict positive, negative, and step slices [start:stop:step] on 'bicycle'."] },
    { id: "d9-pal", label: ["Run palindrome_checker.py comparing [::-1] slicing vs half-length loop."] },
    { id: "d9-tests", label: ["Pass python projects/day-09/check_day09.py cleanly."] },
  ],
  recapBullets: [
    { lead: [{ strong: "Half-Open Ranges" }], body: ["Both ", { code: "range(start, stop, step)" }, " and ", { code: "s[start:stop:step]" }, " include ", { code: "start" }, " and exclude ", { code: "stop" }, ", so slice length equals ", { code: "stop - start" }, "."] },
    { lead: [{ strong: "Direct Iteration" }], body: ["Loop with ", { code: "for ch in word:" }, " when you only need values; use ", { code: "range(len(word))" }, " only when you need numeric indices."] },
    { lead: [{ strong: "Palindrome Patterns" }], body: ["Clean input once with ", { code: ".casefold()" }, " and ", { code: ".isalnum()" }, "; compare ", { code: "s == s[::-1]" }, " against an early-exit index loop."] },
    { lead: [{ strong: "Companion DSA Module" }], body: ["Big-O complexity, container lookup speed, and duplicate detection now live in Track 02 · DSA 01."] },
  ],
};
