export default {
  slug: "day-10-lists-watchlist",
  dayNumber: 10,
  track: "python",
  pageTitle: "Day 10: Lists, Comprehensions & Watchlist Helper",
  description:
    "Master Python lists (.append, .pop, .sort, enumerate, list comprehensions) and build a minimal in-memory Watchlist helper.",
  shortNavLabel: "10 · Lists & Watchlist",
  hubTitle: "Lists (.append, .pop, .sort, enumerate) & Watchlist Helper",
  hubSummary:
    "Update lists in place, number entries with enumerate(), transform data with list comprehensions, and build a Watchlist helper.",
  keywords: [
    "lists", "append", "pop", "sort", "sorted", "enumerate",
    "list comprehension", "listcomp", "watchlist", "mutability",
  ],
  metaChips: [
    { label: "DAY 10 · COLLECTIONS", tone: "blue" },
    { label: "~1.0H SESSION" },
    { label: "1 FIGURE · 1 LAB" },
  ],
  heroHeading: ["Lists, Methods, Comprehensions & Watchlist Helper"],
  heroLead: [
    "Learn Python's core list methods (.append, .pop, .sort), enumerate(), and list comprehensions — then build a minimal in-memory Watchlist helper.",
  ],
  dividerLabel: "PART 01 · PYTHON LISTS",
  outline: [
    { href: "#lists", sideLabel: "01 · List Methods & Comprehensions", pillLabel: "01 Lists", search: "append pop sort sorted enumerate list comprehension" },
    { href: "#watchlist", sideLabel: "02 · Watchlist Helper Lab", pillLabel: "02 Watchlist", search: "watchlist add remove filter format" },
    { href: "#practice", sideLabel: "03 · Quiz & Checklist", pillLabel: "03 Quiz" },
  ],
  cmdPlaceholder: "Jump to lists, append, pop, sort, enumerate, comprehension or watchlist",
  quizTitle: "Quick Quiz & Day 10 Checklist",
  quizSectionNum: "03",
  quizQuestions: [
    {
      id: "d10-q1",
      question: ["1. What is the key difference between ", { code: "items.sort()" }, " and ", { code: "sorted(items)" }, "?"],
      options: [
        { label: [{ code: "items.sort()" }, " mutates the list in place and returns ", { code: "None" }, "; ", { code: "sorted(items)" }, " returns a new list."], correct: true },
        { label: [{ code: "sorted(items)" }, " mutates the list in place and only works on strings."], correct: false },
        { label: ["Both return a new sorted tuple."], correct: false },
      ],
      explanation: "Python signals in-place mutation by returning None from list.sort(), whereas sorted() leaves the original iterable untouched.",
    },
    {
      id: "d10-q2",
      question: ["2. Why use ", { code: "enumerate(items, start=1)" }, " when printing a numbered Watchlist?"],
      options: [
        { label: ["It pairs each item with a 1-based counter cleanly without managing a manual index variable."], correct: true },
        { label: ["It sorts the list alphabetically before printing."], correct: false },
        { label: ["It converts the list into a dictionary automatically."], correct: false },
      ],
      explanation: "enumerate(iterable, start=1) yields (1, item0), (2, item1), ... cleanly in one readable loop header.",
    },
    {
      id: "d10-q3",
      question: ["3. When is a list comprehension preferable to a manual ", { code: "for" }, " loop calling ", { code: ".append()" }, "?"],
      options: [
        { label: ["When your sole goal is building a new transformed or filtered list."], correct: true },
        { label: ["When you only want to print values and discard them."], correct: false },
        { label: ["When the loop body needs nested error handling and side effects."], correct: false },
      ],
      explanation: "A list comprehension makes intent explicit: build a new list directly without boilerplate.",
    },
  ],
  checklistItems: [
    { id: "d10-lists", label: ["Practice .append(), .pop(), .sort(), enumerate(), and a one-line list comprehension."] },
    { id: "d10-watch", label: ["Run watchlist.py and confirm case-insensitive sort and filtering work."] },
    { id: "d10-tests", label: ["Pass python projects/day-10/check_day10.py cleanly."] },
  ],
  recapBullets: [
    { lead: [{ strong: "In-Place vs New" }], body: [{ code: ".append()" }, " and ", { code: ".sort()" }, " mutate in place and return ", { code: "None" }, "; ", { code: "sorted()" }, " and listcomps return a new list."] },
    { lead: [{ strong: "Numbered Loops" }], body: ["Use ", { code: "enumerate(items, start=1)" }, " instead of maintaining a manual counter variable."] },
    { lead: [{ strong: "List Comprehensions" }], body: ["Reach for ", { code: "[expr for x in items if cond]" }, " when your explicit goal is producing a new list."] },
    { lead: [{ strong: "Companion DSA Module" }], body: ["SimpleHashMap (separate chaining) and #242 Valid Anagram now live in Track 02 · DSA 02."] },
  ],
};
