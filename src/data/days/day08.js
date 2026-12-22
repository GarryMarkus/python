export default {
  slug: "day-08-while-loops-guards-guessing-game",
  dayNumber: 8,
  track: "python",
  pageTitle: "Day 8: while Loops, Counters, Guards, break & continue",
  description:
    "Learn while loops, loop counters, infinite loop guards, break, continue, and while/else — then build a modular Number Guessing Game CLI with def, return, and a 7-attempt limit.",
  shortNavLabel: "08 · while Loops & Guessing Game",
  hubTitle: "Week 2 · while Loops, break, continue & Guessing Game",
  hubSummary:
    "Control repeated execution safely with counters, guards, break, and continue, then build a testable Number Guessing Game CLI.",
  keywords: [
    "week 2", "while", "loop", "counter", "infinite loop", "guard",
    "break", "continue", "while else", "while True", "number guessing game",
    "random", "randint", "CS50P", "binary search",
  ],
  metaChips: [
    { label: "DAY 08 · WEEK 2", tone: "blue" },
    { label: "LOOPS" },
    { label: "2 FIGURES · 1 MODULAR CLI" },
  ],
  heroHeading: ["while Loops, Counters, Guards, break & continue"],
  heroLead: [
    "Repeat work until a condition turns false without freezing your terminal. Master loop counters, infinite-loop guards, break, and continue, then build a modular Number Guessing Game CLI.",
  ],
  dividerLabel: "WEEK 2 · WHILE LOOPS",
  outline: [
    { href: "#while-basics", sideLabel: "01 · while, Counters & Guards", pillLabel: "01 while", search: "while counter infinite loop guard update" },
    { href: "#break-continue", sideLabel: "02 · break, continue & while/else", pillLabel: "02 Control", search: "break continue while True else input validation" },
    { href: "#project", sideLabel: "03 · Number Guessing Game CLI", pillLabel: "03 Game CLI", search: "guessing game random randint attempts modular" },
    { href: "#practice", sideLabel: "04 · Quiz & Checklist", pillLabel: "04 Quiz" },
  ],
  cmdPlaceholder: "Jump to while loops, counter, break, continue, guessing game or quiz",
  quizTitle: "Quick Quiz & Day 8 Checklist",
  quizSectionNum: "04",
  quizQuestions: [
    {
      id: "d8-q1",
      question: ["1. What causes a ", { code: "while attempts < 7:" }, " loop to become an infinite loop?"],
      options: [
        { label: ["Using ", { code: "attempts = 0" }, " before the loop starts."], correct: false },
        { label: ["Forgetting to update ", { code: "attempts" }, " inside the loop body (or hitting ", { code: "continue" }, " before incrementing on every path)."], correct: true },
        { label: ["Using ", { code: "<" }, " instead of ", { code: "<=" }, " in the condition."], correct: false },
      ],
      explanation: "A while loop only stops when its guard turns False or a break/return runs, so every repeating path must make progress.",
    },
    {
      id: "d8-q2",
      question: ["2. In the guessing game, what does ", { code: "continue" }, " do when ", { code: "parse_guess(raw)" }, " raises ", { code: "ValueError" }, "?"],
      options: [
        { label: ["Exits the entire game immediately."], correct: false },
        { label: ["Skips ", { code: "attempts += 1" }, " and jumps back to the ", { code: "while" }, " condition for another prompt."], correct: true },
        { label: ["Resets ", { code: "attempts" }, " back to ", { code: "0" }, "."], correct: false },
      ],
      explanation: "continue ends only the current iteration and re-checks the loop condition, so invalid typing does not cost a player try.",
    },
    {
      id: "d8-q3",
      question: ["3. When does a ", { code: "while ... else:" }, " block execute its ", { code: "else:" }, " branch?"],
      options: [
        { label: ["Only if the loop finishes normally without hitting ", { code: "break" }, " or ", { code: "return" }, "."], correct: true },
        { label: ["Only when ", { code: "break" }, " runs inside the loop."], correct: false },
        { label: ["After every single iteration."], correct: false },
      ],
      explanation: "A loop's else clause runs only when the loop condition becomes falsy on its own — it is skipped when exited via break or return.",
    },
    {
      id: "d8-q4",
      question: ["4. Why is ", { code: "MAX_ATTEMPTS = 7" }, " enough to always find a secret integer between ", { code: "1" }, " and ", { code: "100" }, "?"],
      options: [
        { label: ["Each high/low hint lets you cut the remaining range in half (binary search)."], correct: true },
        { label: ["Because ", { code: "random.randint" }, " avoids numbers above 50."], correct: false },
        { label: ["100 divided by 7 equals 14."], correct: false },
      ],
      explanation: "Halving 100 possible numbers each guess leaves at most 50 → 25 → 13 → 7 → 4 → 2 → 1, guaranteeing the answer in 7 guesses.",
    },
    {
      id: "d8-q5",
      question: ["5. In ", { code: "while True:" }, ", what prevents the replay loop in ", { code: "main()" }, " from running forever?"],
      options: [
        { label: ["Python automatically stops ", { code: "while True:" }, " after 10 rounds."], correct: false },
        { label: ["Checking ", { code: 'if again not in ("y", "yes"): break' }, " to exit the loop explicitly."], correct: true },
        { label: ["Placing ", { code: "continue" }, " at the end of ", { code: "main()" }, "."], correct: false },
      ],
      explanation: "Every while True loop requires an explicit exit condition backed by break or return.",
    },
  ],
  checklistItems: [
    { id: "d8-while", label: ["Trace a counter-controlled while loop from initialization to exit."] },
    { id: "d8-guard", label: ["Identify and fix an infinite-loop bug caused by a missing counter update."] },
    { id: "d8-control", label: ["Use continue to skip invalid input and break to exit while True safely."] },
    { id: "d8-game", label: ["Build guessing_game.py from scratch using def, return, and MAX_ATTEMPTS = 7."] },
    { id: "d8-tests", label: ["Pass python projects/day-08/check_day08.py and commit Week 2 Day 7 notes."] },
  ],
  recapBullets: [
    { lead: [{ strong: "Progress Guarantee" }], body: ["Initialize a counter before ", { code: "while" }, ", guard it in the header, and make sure every normal path updates it."] },
    { lead: [{ strong: "continue vs break" }], body: ["", { code: "continue" }, " skips straight to the next iteration check; ", { code: "break" }, " exits the innermost loop immediately."] },
    { lead: [{ strong: "while/else" }], body: ["The ", { code: "else:" }, " block on a loop runs only if the loop terminates naturally without ", { code: "break" }, "."] },
    { lead: [{ strong: "Testable Loops" }], body: ["Passing ", { code: "read_input" }, " and ", { code: "write_output" }, " lets ", { code: "check_day08.py" }, " test wins, losses, and skipped typos automatically."] },
  ],
};
