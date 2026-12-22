export default {
  slug: "dsa-04-blind-recall-big-o-summary",
  dayNumber: 4,
  track: "dsa",
  contentFolder: "dsa",
  contentFile: "dsa04",
  pageTitle: "DSA 04: Arrays & Hashing Blind Recall & Big-O Summary",
  description:
    "Re-solve all four core Arrays & Hashing patterns from a blank file without notes or AI, and lock in your one-page Big-O & Hashing summary sheet.",
  shortNavLabel: "04 · Blind Recall & Summary",
  hubTitle: "Arrays & Hashing Blind Recall & Big-O Summary",
  hubSummary:
    "Re-implement seen sets, frequency counts, complement maps, and tuple-key grouping from memory with a one-page Big-O recall card.",
  keywords: [
    "DSA", "blind recall", "Big-O", "hashing", "summary",
    "217", "242", "1", "49", "week 2 review", "load factor",
  ],
  metaChips: [
    { label: "DSA 04 · REVIEW", tone: "blue" },
    { label: "~1.0H SESSION" },
    { label: "4 RECALLS · SUMMARY" },
  ],
  heroHeading: ["Arrays & Hashing Blind Recall & Big-O Summary"],
  heroLead: [
    "Close all notes and AI tools, re-implement all four core Arrays & Hashing patterns from a blank file, and review the Big-O & Hashing summary sheet.",
  ],
  dividerLabel: "ARRAYS & HASHING · REVIEW 04",
  outline: [
    { href: "#blind-recall", sideLabel: "01 · Blind Recall (4 Patterns)", pillLabel: "01 Recall", search: "217 242 1 49 blind recall blank file" },
    { href: "#summary-note", sideLabel: "02 · Big-O & Hashing Summary", pillLabel: "02 Summary", search: "big-o hashing summary note load factor chaining" },
    { href: "#practice", sideLabel: "03 · Quiz & Checklist", pillLabel: "03 Quiz" },
  ],
  cmdPlaceholder: "Jump to blind recall, hashing patterns or Big-O summary",
  quizTitle: "Quick Quiz & DSA 04 Checklist",
  quizSectionNum: "03",
  quizQuestions: [
    {
      id: "dsa4-q1",
      question: ["1. Which problem from Week 2 DSA uses a ", { code: "set" }, " instead of a ", { code: "dict" }, " because we only need membership, not an index or count?"],
      options: [
        { label: ["#217 Contains Duplicate"], correct: true },
        { label: ["#1 Two Sum"], correct: false },
        { label: ["#49 Group Anagrams"], correct: false },
      ],
      explanation: "#217 only asks whether a value appeared before — a set answers x in seen in O(1) average time without storing extra values.",
    },
    {
      id: "dsa4-q2",
      question: ["2. Which invariant keeps ", { code: "two_sum([3, 3], 6)" }, " returning ", { code: "[0, 1]" }, " instead of ", { code: "[0, 0]" }, "?"],
      options: [
        { label: ["Check ", { code: "target - num in seen_index" }, " before inserting the current index into ", { code: "seen_index" }, "."], correct: true },
        { label: ["Sort the input list first."], correct: false },
        { label: ["Use a ", { code: "set" }, " instead of a ", { code: "dict" }, "."], correct: false },
      ],
      explanation: "Checking first guarantees you only match against strictly earlier indices, so element 0 never pairs with itself.",
    },
    {
      id: "dsa4-q3",
      question: ["3. Which key type works inside a Python ", { code: "dict" }, " for grouping #49 anagrams?"],
      options: [
        { label: [{ code: "tuple(counts)" }, " (tuple of 26 ints)"], correct: true },
        { label: [{ code: "counts" }, " (mutable list of 26 ints)"], correct: false },
        { label: [{ code: "set(word)" }, " (mutable set of chars)"], correct: false },
      ],
      explanation: "Only hashable immutable types like tuple(ints) can be dict keys; lists and sets raise TypeError.",
    },
  ],
  checklistItems: [
    { id: "dsa4-recall", label: ["Blind-solve #217, #242, #1, and #49 from a blank file without notes."] },
    { id: "dsa4-note", label: ["Review notes/dsa/big-o-and-hashing-summary.md and trace one hash collision."] },
    { id: "dsa4-tests", label: ["Pass python projects/dsa-04/check_dsa04.py cleanly."] },
  ],
  recapBullets: [
    { lead: [{ strong: "4 Hashing Invariants" }], body: ["#217 uses a seen ", { code: "set" }, "; #242 balances a frequency ", { code: "dict" }, "; #1 checks complement before storing index; #49 keys by ", { code: "tuple(counts)" }, "."] },
    { lead: [{ strong: "Summary Note" }], body: ["Keep ", { code: "notes/dsa/big-o-and-hashing-summary.md" }, " handy as your one-page recall card."] },
    { lead: [{ strong: "Health Rule" }], body: ["Average ", { code: "O(1)" }, " hashing depends on keeping ", { code: "size / capacity <= 0.7" }, " with hashable keys."] },
  ],
};
