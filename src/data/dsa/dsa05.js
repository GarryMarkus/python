export default {
  slug: "dsa-05-light-simulation-blind-recall",
  dayNumber: 5,
  track: "dsa",
  contentFolder: "dsa",
  contentFile: "dsa05",
  pageTitle: "DSA 05: Simulation & Recall",
  description:
    "Trace state changes cleanly, guard invalid commands with narrow exceptions (EAFP vs LBYL), and blind-recall both core Week 2 hash patterns from memory.",
  shortNavLabel: "05 · Simulation & Recall",
  hubTitle: "Simulation & Recall",
  hubSummary:
    "State tracing, EAFP input guards, decision guide for lists/dicts/sets, and blind recall.",
  keywords: [
    "DSA", "simulation", "state trace", "blind recall", "retention",
    "try", "except", "ValueError", "EAFP", "LBYL",
    "codeforces", "282A", "bit++", "leetcode", "1", "two sum", "217",
    "contains duplicate", "242", "deferred", "2026-12-27",
  ],
  metaChips: [
    { label: "DSA 05 · RETENTION", tone: "blue" },
    { label: "~45M–1H SESSION" },
    { label: "3 FIGURES · 2 LABS" },
  ],
  heroHeading: ["Simulation & Recall"],
  heroLead: [
    "Paired with Day 13 (error handling) · Sun Dec 27. Trace state safely, fail loudly on invalid inputs, review which data structure fits each problem, and blind-recall pair-sum lookup and duplicate checks.",
  ],
  dividerLabel: "DSA · MODULE 05",
  outline: [
    { href: "#state-validation", sideLabel: "01 · State Tracing & Guards", pillLabel: "01 Guards", search: "try except else EAFP LBYL narrow exception ValueError" },
    { href: "#light-simulation", sideLabel: "02 · Guarded Simulation", pillLabel: "02 Simulation", search: "282A bit++ increment decrement ValueError" },
    { href: "#decision-guide", sideLabel: "03 · Picking the Right Structure", pillLabel: "03 Guide", search: "list set dict big-o space time choice" },
    { href: "#blind-recall", sideLabel: "04 · Blind Recall", pillLabel: "04 Recall", search: "blind recall two sum 1 contains duplicate 217 blank file" },
    { href: "#practice", sideLabel: "05 · Quiz & Checklist", pillLabel: "05 Quiz" },
  ],
  cmdPlaceholder: "Jump to state tracing, EAFP, simulation, decision guide or blind recall",
  quizTitle: "Quick Quiz & DSA 05 Checklist",
  quizSectionNum: "05",
  quizQuestions: [
    {
      id: "dsa5-q1",
      question: ["1. Why raise ", { code: "ValueError" }, " in the ", { code: "else:" }, " branch when simulating ", { code: "++X / X++ / --X / X--" }, "?"],
      options: [
        { label: ["So unexpected commands fail loudly instead of silently leaving ", { code: "x" }, " unchanged."], correct: true },
        { label: ["Because Python requires an ", { code: "else:" }, " error in every ", { code: "for" }, " loop."], correct: false },
        { label: ["To convert negative numbers to positive."], correct: false },
      ],
      explanation: "Failing loudly catches typos and bad test input immediately rather than masking bugs.",
    },
    {
      id: "dsa5-q2",
      question: ["2. In ", { code: "try / except / else" }, ", what belongs inside ", { code: "try:" }, " vs ", { code: "else:" }, "?"],
      options: [
        { label: ["Put only the minimal risky line inside ", { code: "try:" }, " and follow-up logic in ", { code: "else:" }, "."], correct: true },
        { label: ["Put the entire script inside ", { code: "try:" }, " and leave ", { code: "else:" }, " empty."], correct: false },
        { label: ["Put error handling code inside ", { code: "else:" }, "."], correct: false },
      ],
      explanation: "Narrow try blocks stop except handlers from accidentally swallowing unrelated bugs in follow-up code.",
    },
    {
      id: "dsa5-q3",
      question: ["3. In blind recall, which data structure solves duplicate detection vs pair-sum index lookup?"],
      options: [
        { label: [{ code: "set" }, " for duplicate detection; ", { code: "dict" }, " (value -> index) for pair-sum lookup."], correct: true },
        { label: ["Sorted tuple for both."], correct: false },
        { label: [{ code: "list" }, " for both in ", { code: "O(1)" }, " time."], correct: false },
      ],
      explanation: "Use a set when you only need presence, and a dict when you must attach extra data like an index.",
    },
    {
      id: "dsa5-q4",
      question: ["4. Which invariant guarantees ", { code: "two_sum([3, 3], 6)" }, " returns ", { code: "[0, 1]" }, "?"],
      options: [
        { label: ["Look up ", { code: "target - value" }, " before inserting the current index into ", { code: "seen_index" }, "."], correct: true },
        { label: ["Sort the array first."], correct: false },
        { label: ["Replace the dict with a set."], correct: false },
      ],
      explanation: "Checking first only matches strictly earlier elements, preventing index 0 from pairing with itself.",
    },
  ],
  checklistItems: [
    { id: "dsa5-trace", label: ["Hand-trace one simulation input table (step, command, x before, x after)."] },
    { id: "dsa5-282a", label: ["Solve CF 282A (Bit++, 800) with explicit ValueError validation."] },
    { id: "dsa5-guide", label: ["Use the list vs set vs dict decision guide to justify one optimization."] },
    { id: "dsa5-recall", label: ["Blind re-solve LC #1 (Two Sum) and LC #217 (Contains Duplicate) from a blank file."] },
    { id: "dsa5-tests", label: ["Pass python projects/dsa-05/check_dsa05.py cleanly."] },
  ],
  recapBullets: [
    { lead: [{ strong: "Guard Simulations" }], body: ["Trace state changes on paper, validate commands explicitly, and fail loudly on bad input."] },
    { lead: [{ strong: "Narrow try / else" }], body: ["Guard only the risky call inside ", { code: "try:" }, " and run clean follow-up code in ", { code: "else:" }, "."] },
    { lead: [{ strong: "Choose by Question" }], body: ["Ordered access -> list; presence/uniqueness -> set; key -> index/count -> dict."] },
    { lead: [{ strong: "Week 3 Next" }], body: ["2D grid distance, anagram frequency checks, grouping, and top-K buckets start Week 3."] },
  ],
};
