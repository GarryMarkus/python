export default {
  slug: "day-11-dicts-word-frequency",
  dayNumber: 11,
  track: "python",
  pageTitle: "Day 11: Dictionaries (.get, .items, .keys, .values) & Word Frequency",
  description:
    "Master Python dictionaries (.get, .items, .keys, .values) and build a compact Word-Frequency counter script.",
  shortNavLabel: "11 · Dicts & Word Freq",
  hubTitle: "Dictionaries (.get, .items, .keys, .values) & Word-Frequency Script",
  hubSummary:
    "Look up keys safely with .get(), iterate via .items()/.keys()/.values(), and rank words with a compact counter script.",
  keywords: [
    "dict", "dictionary", "get", "items", "keys", "values",
    "word frequency", "KeyError", "counting",
  ],
  metaChips: [
    { label: "DAY 11 · COLLECTIONS", tone: "blue" },
    { label: "~1.0H SESSION" },
    { label: "1 LAB · 4 METHODS" },
  ],
  heroHeading: ["Dictionaries & Compact Word-Frequency Counter"],
  heroLead: [
    "Learn Python's core dict methods (.get, .items, .keys, .values) and build a clean Word-Frequency counter sorted by highest count.",
  ],
  dividerLabel: "PART 01 · PYTHON DICTIONARIES",
  outline: [
    { href: "#dicts", sideLabel: "01 · Dictionary Views & .get()", pillLabel: "01 Dicts", search: "dict get items keys values keyerror" },
    { href: "#word-freq", sideLabel: "02 · Word-Frequency Lab", pillLabel: "02 Counter", search: "word frequency sort tie break" },
    { href: "#practice", sideLabel: "03 · Quiz & Checklist", pillLabel: "03 Quiz" },
  ],
  cmdPlaceholder: "Jump to dict methods, .get, .items, .keys, .values or word frequency",
  quizTitle: "Quick Quiz & Day 11 Checklist",
  quizSectionNum: "03",
  quizQuestions: [
    {
      id: "d11-q1",
      question: ["1. What does ", { code: "counts.get(word, 0)" }, " return when ", { code: "word" }, " is not yet in ", { code: "counts" }, "?"],
      options: [
        { label: ["Raises ", { code: "KeyError" }], correct: false },
        { label: ["Returns ", { code: "0" }, " without inserting the key."], correct: true },
        { label: ["Inserts ", { code: "word: 0" }, " and returns ", { code: "None" }, "."], correct: false },
      ],
      explanation: "dict.get(k, default) returns default safely when k is missing and leaves the dict unchanged.",
    },
    {
      id: "d11-q2",
      question: ["2. Which expression loops over both keys and values of a dictionary ", { code: "counts" }, " cleanly?"],
      options: [
        { label: [{ code: "for word, freq in counts.items():" }], correct: true },
        { label: [{ code: "for word, freq in counts.keys():" }], correct: false },
        { label: [{ code: "for word, freq in counts.values():" }], correct: false },
      ],
      explanation: ".items() yields (key, value) pairs; .keys() yields only keys and .values() yields only values.",
    },
    {
      id: "d11-q3",
      question: ["3. In ", { code: "sorted(counts.items(), key=lambda pair: (-pair[1], pair[0]))" }, ", why negate ", { code: "pair[1]" }, "?"],
      options: [
        { label: ["To sort counts descending while keeping alphabetical ties ascending."], correct: true },
        { label: ["To remove negative counts from the dictionary."], correct: false },
        { label: ["To reverse the entire dictionary in place."], correct: false },
      ],
      explanation: "Negating the integer count sorts highest frequency first while pair[0] breaks ties A -> Z.",
    },
  ],
  checklistItems: [
    { id: "d11-dict", label: ["Practice .get(), .items(), .keys(), and .values() on a frequency dict."] },
    { id: "d11-word", label: ["Run word_frequency.py and trace the descending count sort key (-pair[1], pair[0])."] },
    { id: "d11-tests", label: ["Pass python projects/day-11/check_day11.py cleanly."] },
  ],
  recapBullets: [
    { lead: [{ strong: "Safe Lookups" }], body: ["Use ", { code: "d.get(k, 0)" }, " when incrementing tallies so missing keys never raise ", { code: "KeyError" }, "."] },
    { lead: [{ strong: "Dict Views" }], body: [{ code: ".items()" }, " yields ", { code: "(key, value)" }, " pairs; ", { code: ".keys()" }, " gives unique labels; ", { code: ".values()" }, " powers totals like ", { code: "sum(d.values())" }, "."] },
    { lead: [{ strong: "Multi-Key Sorting" }], body: ["Sort frequency rankings cleanly with ", { code: "key=lambda p: (-p[1], p[0])" }, "."] },
    { lead: [{ strong: "Companion DSA Module" }], body: ["One-pass complement lookup, hashable keys, and anagram grouping now live in Track 02 · DSA 03."] },
  ],
};
