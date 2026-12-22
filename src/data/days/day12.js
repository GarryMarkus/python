export default {
  slug: "day-12-sets-tuples-dsa-blind-recall",
  dayNumber: 12,
  track: "python",
  pageTitle: "Day 12: Sets, Tuples & Week 2 DSA Blind Recall (#217, #242, #1, #49)",
  description:
    "Learn Python sets (union, intersection, difference, symmetric difference) and tuple immutability & unpacking — then blind-recall #217, #242, #1, and #49 alongside a Big-O & Hashing summary sheet.",
  shortNavLabel: "12 · Sets, Tuples & Blind Recall",
  hubTitle: "Week 2 Review · Sets, Tuples & DSA Blind Recall (#217, #242, #1, #49)",
  hubSummary:
    "Master set math operators and tuple unpacking, then re-solve all four Arrays & Hashing problems from memory with a Big-O & Hashing summary.",
  keywords: [
    "sets", "tuples", "union", "intersection", "difference", "symmetric difference",
    "immutability", "unpacking", "blind recall", "Big-O", "hashing", "summary",
    "217", "242", "1", "49", "week 2 review", "DSA",
  ],
  metaChips: [
    { label: "DAY 12 · WEEK 2 REVIEW", tone: "blue" },
    { label: "~1.75H SESSION" },
    { label: "2 FIGURES · 4 RECALLS" },
  ],
  heroHeading: ["Sets, Tuples & DSA Blind Recall: #217, #242, #1, #49"],
  heroLead: [
    "Part 1 covers Python sets (union, intersection, difference, symmetric difference) and tuple immutability & unpacking. Part 2 runs a closed-book blind recall of #217, #242, #1, and #49 with a Big-O & Hashing summary note.",
  ],
  dividerLabel: "PART 01 · SETS & TUPLES",
  outline: [
    { href: "#sets-tuples", sideLabel: "01 · Sets & Tuples", pillLabel: "01 Sets", search: "set tuple union intersection difference unpacking immutable" },
    { href: "#blind-recall", sideLabel: "02 · DSA Blind Recall (4 Problems)", pillLabel: "02 Recall", search: "217 242 1 49 blind recall blank file" },
    { href: "#summary-note", sideLabel: "03 · Big-O & Hashing Summary", pillLabel: "03 Summary", search: "big-o hashing summary note load factor chaining" },
    { href: "#practice", sideLabel: "04 · Quiz & Checklist", pillLabel: "04 Quiz" },
  ],
  cmdPlaceholder: "Jump to sets, union, intersection, tuples, unpacking, blind recall or summary",
  quizTitle: "Quick Quiz & Day 12 Checklist",
  quizSectionNum: "04",
  quizQuestions: [
    {
      id: "d12-q1",
      question: ["1. Given ", { code: "a = {1, 2, 3}" }, " and ", { code: "b = {3, 4}" }, ", what does ", { code: "a - b" }, " return?"],
      options: [
        { label: [{ code: "{1, 2}" }], correct: true },
        { label: [{ code: "{3}" }], correct: false },
        { label: [{ code: "{1, 2, 4}" }], correct: false },
      ],
      explanation: "Set difference (a - b) keeps elements that belong to a and do NOT appear in b.",
    },
    {
      id: "d12-q2",
      question: ["2. How do you create an empty Python ", { code: "set" }, " (not an empty dict)?"],
      options: [
        { label: [{ code: "{}" }], correct: false },
        { label: [{ code: "set()" }], correct: true },
        { label: [{ code: "()" }], correct: false },
      ],
      explanation: "{} creates an empty dict and () creates an empty tuple. Always call set() for an empty set.",
    },
    {
      id: "d12-q3",
      question: ["3. With ", { code: "head, *rest = (10, 20, 30, 40)" }, ", what are ", { code: "head" }, " and ", { code: "rest" }, "?"],
      options: [
        { label: [{ code: "head = 10" }, " and ", { code: "rest = [20, 30, 40]" }], correct: true },
        { label: [{ code: "head = 10" }, " and ", { code: "rest = (20, 30, 40)" }], correct: false },
        { label: ["Raises ", { code: "ValueError" }], correct: false },
      ],
      explanation: "Starred unpacking (*rest) always collects remaining items into a list, even when unpacking a tuple.",
    },
    {
      id: "d12-q4",
      question: ["4. Which problem from Week 2 DSA uses a ", { code: "set" }, " instead of a ", { code: "dict" }, " because we only need membership, not an index or count?"],
      options: [
        { label: ["#217 Contains Duplicate"], correct: true },
        { label: ["#1 Two Sum"], correct: false },
        { label: ["#49 Group Anagrams"], correct: false },
      ],
      explanation: "#217 only asks whether a value appeared before — a set answers x in seen in O(1) average time without storing extra values.",
    },
    {
      id: "d12-q5",
      question: ["5. Which invariant keeps ", { code: "two_sum([3, 3], 6)" }, " returning ", { code: "[0, 1]" }, " instead of ", { code: "[0, 0]" }, "?"],
      options: [
        { label: ["Check ", { code: "target - num in seen_index" }, " before inserting the current index into ", { code: "seen_index" }, "."], correct: true },
        { label: ["Sort the input list first."], correct: false },
        { label: ["Use a ", { code: "set" }, " instead of a ", { code: "dict" }, "."], correct: false },
      ],
      explanation: "Checking first guarantees you only match against strictly earlier indices, so element 0 never pairs with itself.",
    },
  ],
  checklistItems: [
    { id: "d12-sets", label: ["Practice |, &, -, and ^ set operators and remember set() vs {}."] },
    { id: "d12-tuples", label: ["Unpack a fixed record tuple and capture excess values with *rest."] },
    { id: "d12-recall", label: ["Blind-solve #217, #242, #1, and #49 from a blank file without notes."] },
    { id: "d12-note", label: ["Review notes/dsa/big-o-and-hashing-summary.md and trace one hash collision."] },
    { id: "d12-tests", label: ["Pass python projects/day-12/check_day12.py and commit Week 2 cleanly."] },
  ],
  recapBullets: [
    { lead: [{ strong: "Set Operators" }], body: ["Use ", { code: "a | b" }, " (union), ", { code: "a & b" }, " (intersection), ", { code: "a - b" }, " (difference), and ", { code: "a ^ b" }, " (symmetric difference); create empty sets with ", { code: "set()" }, "."] },
    { lead: [{ strong: "Tuples" }], body: ["Immutable fixed-length records; unpack directly (", { code: "lat, lon = coord" }, ") instead of repeating ", { code: "[0]" }, " and ", { code: "[1]" }, "."] },
    { lead: [{ strong: "4 Hashing Invariants" }], body: ["#217 uses a seen ", { code: "set" }, "; #242 balances a frequency ", { code: "dict" }, "; #1 checks complement before storing index; #49 keys by ", { code: "tuple(counts)" }, "."] },
    { lead: [{ strong: "Summary Note" }], body: ["Keep ", { code: "notes/dsa/big-o-and-hashing-summary.md" }, " handy as your one-page Week 2 recall card."] },
  ],
};
