export default {
  slug: "dsa-05-light-simulation-blind-recall",
  dayNumber: 5,
  track: "dsa",
  contentFolder: "dsa",
  contentFile: "dsa05",
  pageTitle: "DSA 05: Light Simulation & Blind Recall",
  description:
    "Practice safe state simulation with explicit error checks, then blind re-solve complement lookup and duplicate detection from a blank file.",
  shortNavLabel: "05 · Simulation & Blind Recall",
  hubTitle: "Light Simulation & Blind Recall",
  hubSummary:
    "Paired with Python Day 13 (error handling: try/except) · Sun 2026-12-27 AM: simulate +/- statements safely and blind re-solve core hash patterns (anagrams deferred to Week 3).",
  keywords: [
    "DSA", "simulation", "blind recall", "retention", "try", "except", "ValueError",
    "codeforces", "282A", "bit++", "leetcode", "1", "two sum", "217",
    "contains duplicate", "242", "deferred", "2026-12-27",
  ],
  metaChips: [
    { label: "DSA 05 · SUN DEC 27", tone: "blue" },
    { label: "~45M–1H · AM ONLY" },
    { label: "PAIRED: DAY 13" },
  ],
  heroHeading: ["Light Simulation & Blind Recall"],
  heroLead: [
    "Paired with Python Day 13 (try/except error handling) for Sun 2026-12-27 (AM only). Simulate statement updates with strict validation, then blind re-solve complement lookup and duplicate detection from memory (frequency anagram checks deferred to Week 3).",
  ],
  dividerLabel: "HABIT-FIRST DSA · SUN 2026-12-27",
  outline: [
    { href: "#light-simulation", sideLabel: "01 · Safe State Simulation", pillLabel: "01 Simulation", search: "282A bit++ increment decrement ValueError" },
    { href: "#blind-recall", sideLabel: "02 · Blind Recall (2 Patterns)", pillLabel: "02 Recall", search: "blind recall two sum 1 contains duplicate 217 blank file" },
    { href: "#practice", sideLabel: "03 · Quiz & Checklist", pillLabel: "03 Quiz" },
  ],
  cmdPlaceholder: "Jump to simulation, ValueError guard, blind recall or Week 3 note",
  quizTitle: "Quick Quiz & DSA 05 Checklist",
  quizSectionNum: "03",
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
      question: ["2. In blind recall, which data structure solves duplicate detection vs pair-sum index lookup?"],
      options: [
        { label: [{ code: "set" }, " for duplicate detection; ", { code: "dict" }, " (value -> index) for pair-sum lookup."], correct: true },
        { label: ["Sorted tuple for both."], correct: false },
        { label: [{ code: "list" }, " for both in ", { code: "O(1)" }, " time."], correct: false },
      ],
      explanation: "Use a set when you only need presence, and a dict when you must attach extra data like an index.",
    },
    {
      id: "dsa5-q3",
      question: ["3. Which invariant guarantees ", { code: "two_sum([3, 3], 6)" }, " returns ", { code: "[0, 1]" }, "?"],
      options: [
        { label: ["Look up ", { code: "target - value" }, " before inserting the current index into ", { code: "seen_index" }, "."], correct: true },
        { label: ["Sort the array first."], correct: false },
        { label: ["Replace the dict with a set."], correct: false },
      ],
      explanation: "Checking first only matches strictly earlier elements, preventing index 0 from pairing with itself.",
    },
  ],
  checklistItems: [
    { id: "dsa5-282a", label: ["Solve CF 282A (Bit++, 800) with explicit ValueError validation."] },
    { id: "dsa5-recall", label: ["Blind re-solve LC #1 (Two Sum) and LC #217 (Contains Duplicate) from a blank file."] },
    { id: "dsa5-tests", label: ["Pass python projects/dsa-05/check_dsa05.py cleanly."] },
  ],
  recapBullets: [
    { lead: [{ strong: "Guard Simulations" }], body: ["Validate command strings explicitly and raise ", { code: "ValueError" }, " on unknown inputs."] },
    { lead: [{ strong: "Retention First" }], body: ["Closing the week by recalling two core patterns cold beats rushing new problems."] },
    { lead: [{ strong: "Week 3 Queue" }], body: ["2D grid distance (CF 263A), frequency anagram checks (LC #242), grouping, and top-K buckets start Week 3."] },
  ],
};
