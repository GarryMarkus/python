export default {
  slug: "day-07-conditionals-comparisons-logic",
  dayNumber: 7,
  track: "python",
  pageTitle: "Day 7: Conditionals (if, elif, else), Comparisons & Logical Operators",
  description:
    "Kick off Week 2 with Python branching logic: if/elif/else ordering, comparison operators and chaining, and/or/not truthiness, plus Grade Evaluator and Parity/Leap-Year Checker CLIs.",
  shortNavLabel: "07 · Conditionals & Logic",
  hubTitle: "Week 2 · Conditionals, Comparisons & Logical Operators",
  hubSummary:
    "Make programs decide between paths with if/elif/else, chained comparisons, and/or/not, then build Grade Evaluator and Parity/Leap-Year CLIs.",
  keywords: [
    "week 2", "conditionals", "if", "elif", "else", "comparison", "operators",
    "logical", "and", "or", "not", "truthy", "falsy", "short-circuit",
    "chained comparisons", "is None", "parity", "even", "odd", "leap year",
    "grade evaluator", "CS50P",
  ],
  metaChips: [
    { label: "DAY 07 · WEEK 2", tone: "blue" },
    { label: "CONTROL FLOW" },
    { label: "3 FIGURES · 2 SCRIPTS" },
  ],
  heroHeading: ["Conditionals (if, elif, else), Comparisons & Logical Operators"],
  heroLead: [
    "Week 2 starts with decision-making. Combine comparison operators, ordered if/elif/else branches, and logical operators (and, or, not) to build a Grade Evaluator and a Parity & Leap-Year Checker.",
  ],
  dividerLabel: "WEEK 2 · BRANCHING LOGIC",
  outline: [
    { href: "#branching", sideLabel: "01 · if, elif & else", pillLabel: "01 Branching", search: "if elif else indentation order" },
    { href: "#comparisons", sideLabel: "02 · Comparisons & Chaining", pillLabel: "02 Compare", search: "== != < <= > >= is None chaining" },
    { href: "#logic", sideLabel: "03 · and, or, not & Truthiness", pillLabel: "03 Logic", search: "boolean truthy falsy short-circuit" },
    { href: "#projects", sideLabel: "04 · Build 2 Branching CLIs", pillLabel: "04 Labs", search: "grade evaluator parity leap year" },
    { href: "#practice", sideLabel: "05 · Quiz & Checklist", pillLabel: "05 Quiz" },
  ],
  cmdPlaceholder: "Jump to if/elif, comparisons, and/or/not, grade evaluator, leap year or quiz",
  quizTitle: "Quick Quiz & Day 7 Checklist",
  quizSectionNum: "05",
  quizQuestions: [
    {
      id: "d7-q1",
      question: ["1. With ", { code: "if score >= 60: return 'D'" }, " placed before ", { code: "elif score >= 90: return 'A'" }, ", what does ", { code: "score = 95" }, " return?"],
      options: [
        { label: [{ code: "'A'" }, ", because Python picks the highest matching threshold."], correct: false },
        { label: [{ code: "'D'" }, ", because Python stops at the first branch that evaluates to ", { code: "True" }, "."], correct: true },
        { label: ["Python raises ", { code: "SyntaxError" }, " for unordered branches."], correct: false },
      ],
      explanation: "An if/elif/else chain evaluates top to bottom and executes only the first matching branch, so put stricter thresholds first.",
    },
    {
      id: "d7-q2",
      question: ["2. Which expression checks whether ", { code: "score" }, " sits inside 0 to 100 inclusive in idiomatic Python?"],
      options: [
        { label: [{ code: "0 <= score <= 100" }], correct: true },
        { label: [{ code: "0 <= score or score <= 100" }], correct: false },
        { label: [{ code: "score = 0..100" }], correct: false },
      ],
      explanation: "Python supports chained comparisons: 0 <= score <= 100 means (0 <= score) and (score <= 100) while evaluating score once.",
    },
    {
      id: "d7-q3",
      question: ["3. Which check is recommended when testing whether ", { code: "result" }, " is ", { code: "None" }, "?"],
      options: [
        { label: [{ code: "result == None" }], correct: false },
        { label: [{ code: "result is None" }], correct: true },
        { label: [{ code: "result = None" }], correct: false },
      ],
      explanation: "None is a singleton object, so compare identity using is None (or is not None). A single = is assignment, not comparison.",
    },
    {
      id: "d7-q4",
      question: ["4. Why is the year ", { code: "1900" }, " NOT a leap year under the Gregorian rule?"],
      options: [
        { label: ["1900 is not divisible by 4."], correct: false },
        { label: ["1900 is divisible by 100, and not divisible by 400."], correct: true },
        { label: ["Odd centuries are never leap years."], correct: false },
      ],
      explanation: "Years divisible by 4 are leap years except century years (divisible by 100) unless they are also divisible by 400.",
    },
    {
      id: "d7-q5",
      question: ["5. What does ", { code: '"" or "Learner"' }, " evaluate to in Python?"],
      options: [
        { label: [{ code: "True" }], correct: false },
        { label: [{ code: '"Learner"' }], correct: true },
        { label: [{ code: '""' }], correct: false },
      ],
      explanation: "Python's or operator returns the first truthy operand itself—or the last operand if all are falsy—not necessarily a bool.",
    },
  ],
  checklistItems: [
    { id: "d7-branches", label: ["Trace an ordered if/elif/else chain without skipping or shadowing branches."] },
    { id: "d7-compare", label: ["Use ==, !=, <, <=, >, >=, chained bounds, and is None correctly."] },
    { id: "d7-logic", label: ["Combine conditions using and, or, not and explain truthy/falsy short-circuiting."] },
    { id: "d7-labs", label: ["Build and run grade_evaluator.py and parity_leap_checker.py."] },
    { id: "d7-tests", label: ["Pass python projects/day-07/check_day07.py and commit Week 2 Day 1 scripts."] },
  ],
  recapBullets: [
    { lead: [{ strong: "Branch Order" }], body: ["Python checks ", { code: "if" }, " and ", { code: "elif" }, " top to bottom and stops at the first ", { code: "True" }, " condition—put narrow checks first."] },
    { lead: [{ strong: "Comparisons" }], body: ["Use ", { code: "==" }, " for value equality, ", { code: "is None" }, " for singletons, and chained bounds like ", { code: "0 <= score <= 100" }, "."] },
    { lead: [{ strong: "Logic & Truthiness" }], body: ["", { code: "and" }, " / ", { code: "or" }, " short-circuit and return one of their operands; wrap with ", { code: "bool(...)" }, " only when a strict ", { code: "True" }, "/", { code: "False" }, " is required."] },
    { lead: [{ strong: "Boolean Helpers" }], body: ["Return conditions directly: ", { code: "return number % 2 == 0" }, " is clearer than wrapping it in ", { code: "if ...: return True else: return False" }, "."] },
  ],
};
