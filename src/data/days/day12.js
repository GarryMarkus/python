export default {
  slug: "day-12-sets-tuples",
  dayNumber: 12,
  track: "python",
  pageTitle: "Day 12: Sets & Tuples (Operations, Immutability & Unpacking)",
  description:
    "Master Python set operators (union, intersection, difference, symmetric difference) and tuple immutability & unpacking.",
  shortNavLabel: "12 · Sets & Tuples",
  hubTitle: "Sets & Tuples (Union, Intersection, Difference & Unpacking)",
  hubSummary:
    "Combine unique collections with |, &, -, and ^ operators and unpack immutable tuple records cleanly without magic indexes.",
  keywords: [
    "sets", "tuples", "union", "intersection", "difference", "symmetric difference",
    "immutability", "unpacking", "starred unpacking", "set()",
  ],
  metaChips: [
    { label: "DAY 12 · COLLECTIONS", tone: "blue" },
    { label: "~45M SESSION" },
    { label: "2 FIGURES · 1 LAB" },
  ],
  heroHeading: ["Sets & Tuples: Operators, Immutability & Unpacking"],
  heroLead: [
    "Use set math operators (|, &, -, ^) for fast unique-item comparisons, and unpack immutable tuple records directly into named variables.",
  ],
  dividerLabel: "PART 01 · SETS & TUPLES",
  outline: [
    { href: "#sets", sideLabel: "01 · Sets & Math Operators", pillLabel: "01 Sets", search: "set union intersection difference symmetric empty set()" },
    { href: "#tuples", sideLabel: "02 · Tuples & Unpacking", pillLabel: "02 Tuples", search: "tuple unpacking immutable relative immutability rest" },
    { href: "#practice", sideLabel: "03 · Quiz & Checklist", pillLabel: "03 Quiz" },
  ],
  cmdPlaceholder: "Jump to sets, union, intersection, difference, tuples, immutability or unpacking",
  quizTitle: "Quick Quiz & Day 12 Checklist",
  quizSectionNum: "03",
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
  ],
  checklistItems: [
    { id: "d12-sets", label: ["Practice |, &, -, and ^ set operators and remember set() vs {}."] },
    { id: "d12-tuples", label: ["Unpack a fixed record tuple and capture excess values with *rest."] },
    { id: "d12-tests", label: ["Pass python projects/day-12/check_day12.py cleanly."] },
  ],
  recapBullets: [
    { lead: [{ strong: "Set Operators" }], body: ["Use ", { code: "a | b" }, " (union), ", { code: "a & b" }, " (intersection), ", { code: "a - b" }, " (difference), and ", { code: "a ^ b" }, " (symmetric difference); create empty sets with ", { code: "set()" }, "."] },
    { lead: [{ strong: "Tuples as Records" }], body: ["Immutable fixed-length records; unpack directly (", { code: "lat, lon = coord" }, ") instead of repeating ", { code: "[0]" }, " and ", { code: "[1]" }, "."] },
    { lead: [{ strong: "Relative Immutability" }], body: ["A tuple's slots cannot be reassigned, but a mutable list inside a tuple can still mutate and break hashability."] },
    { lead: [{ strong: "Companion DSA Module" }], body: ["Week 2 Blind Recall (#217, #242, #1, #49) and the Big-O & Hashing summary now live in Track 02 · DSA 04."] },
  ],
};
