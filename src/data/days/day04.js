export default {
  slug: "day-04-scope-docstrings-typing-pep8",
  dayNumber: 4,
  dayCode: "DAY 04",
  pillCode: "TRACK 01 · D04",
  track: "python",
  pageTitle: "Day 4: Scope, Docstrings, Type Hints & PEP 8",
  description:
    "Day 4 study notes: Local vs global scope (LEGB), PEP 257 docstrings, basic type hints (str, int, float), PEP 8 formatting, and refactored modular scripts.",
  shortNavLabel: "04 · Scope, Hints & PEP 8",
  hubTitle: "Scope (LEGB), Docstrings, Type Hints & PEP 8",
  hubSummary:
    "Local/global isolation, PEP 257 docstrings, str/int/float hints, PEP 8 refactored scripts",
  keywords: [
    "scope",
    "local",
    "global",
    "enclosing",
    "builtin",
    "legb",
    "unboundlocalerror",
    "closure",
    "docstring",
    "pep 257",
    "type hints",
    "typing",
    "pep 484",
    "pep 8",
    "formatting",
    "refactor",
  ],
  latestTitle: "Scope, Docstrings, Type Hints & PEP 8",
  metaChips: [
    { label: "DAY 04 // CLEAN PYTHON", tone: "blue" },
    { label: "BEGINNER" },
    { label: "2 DIAGRAMS · 2 REFACTORS" },
  ],
  heroHeading: ["Local vs Global Scope, Docstrings, Basic Type Hints & PEP 8"],
  heroLead: [
    "Working code is step one—clean, predictable code is what turns small scripts into maintainable software. Learn how Python resolves variable scope, document intent with PEP 257 docstrings, add ",
    { code: "str" },
    "/",
    { code: "int" },
    "/",
    { code: "float" },
    " type hints, format everything to PEP 8, and refactor your Day 3 scripts cleanly.",
  ],
  dividerLabel: "CORE CONCEPTS · 01 TO 03",
  buildDividerLabel: "HANDS-ON REFACTORING LABS · 04",
  outline: [
    { href: "#scope", sideLabel: "01 · Local vs Global Scope", pillLabel: "01 Scope" },
    { href: "#docstrings", sideLabel: "02 · Docstrings & Type Hints", pillLabel: "02 Docs & Types" },
    { href: "#pep8", sideLabel: "03 · PEP 8 Formatting", pillLabel: "03 PEP 8" },
    { href: "#projects", sideLabel: "04 · Refactored Scripts", pillLabel: "04 Refactor" },
    { href: "#practice", sideLabel: "05 · Quiz & Checklist", pillLabel: "05 Quiz" },
  ],
  quizTitle: "Quick Quiz & Day 4 Checklist",
  quizSectionNum: "05",
  quizQuestions: [
    {
      id: "d4-q1",
      question: [
        "1. In what order does Python search for a variable name inside a function?",
      ],
      explanation:
        "Python checks Local scope first, then Enclosing functions, then module Global scope, and finally Built-in names (LEGB).",
      options: [
        { label: ["Global -> Built-in -> Local -> Enclosing"], correct: false },
        { label: ["Local -> Enclosing -> Global -> Built-in (LEGB)"], correct: true },
        { label: ["Built-in -> Local -> Global -> Enclosing"], correct: false },
      ],
    },
    {
      id: "d4-q2",
      question: [
        "2. Suppose ",
        { code: "count = 0" },
        " is global. A function runs ",
        { code: "print(count)" },
        " and then ",
        { code: "count = 1" },
        " on the next line. What happens?",
      ],
      explanation:
        "Assigning count = count + 1 inside a function makes count local across the entire function body, so reading count first raises UnboundLocalError.",
      options: [
        {
          label: ["It prints ", { code: "0" }, " cleanly, then updates local ", { code: "count" }],
          correct: false,
        },
        { label: ["It raises ", { code: "UnboundLocalError" }], correct: true },
        { label: ["It mutates global ", { code: "count" }, " to ", { code: "1" }, " automatically"], correct: false },
      ],
    },
    {
      id: "d4-q3",
      question: [
        "3. If you write ",
        { code: "def f(n: int) -> int: return n" },
        ", what happens at runtime if you call ",
        { code: 'f("hi")' },
        "?",
      ],
      explanation:
        "Type hints are optional annotations for IDEs and static checkers like mypy—Python does not block runtime calls with mismatched types.",
      options: [
        {
          label: [
            "Python immediately raises a ",
            { code: "TypeError" },
            " because of ",
            { code: "n: int" },
          ],
          correct: false,
        },
        {
          label: [
            "Python returns ",
            { code: '"hi"' },
            " at runtime; only a static checker/IDE warns you",
          ],
          correct: true,
        },
        {
          label: ["Python converts ", { code: '"hi"' }, " into an integer automatically"],
          correct: false,
        },
      ],
    },
    {
      id: "d4-q4",
      question: ["4. Which typed default parameter follows exact PEP 8 spacing?"],
      explanation:
        "PEP 8 specifies: no space before :, one space after :, and spaces around = ONLY when a parameter also has a type annotation.",
      options: [
        { label: [{ code: "def tax(rate : float=0.18) -> float:" }], correct: false },
        { label: [{ code: "def tax(rate: float = 0.18) -> float:" }], correct: true },
        { label: [{ code: "def tax(rate:float=0.18)->float:" }], correct: false },
      ],
    },
    {
      id: "d4-q5",
      question: ["5. Which docstring follows PEP 257 best practices?"],
      explanation:
        "PEP 257 recommends triple double quotes and an imperative phrase like Return the area...",
      options: [
        { label: [{ code: '"""Return the circle area rounded to 2 decimals."""' }], correct: true },
        { label: [{ code: "'''This function is used for calculating circle area'''" }], correct: false },
        { label: [{ code: "# Return circle area" }], correct: false },
      ],
    },
  ],
  checklistIds: ["d4-scope", "d4-docstrings", "d4-hints", "d4-pep8", "d4-refactor"],
  checklistItems: [
    {
      id: "d4-scope",
      label: [
        "Practice local vs global scope (LEGB) and remove unnecessary globals",
      ],
    },
    {
      id: "d4-docstrings",
      label: [
        "Write PEP 257 triple-double-quoted docstrings on every function and module",
      ],
    },
    {
      id: "d4-hints",
      label: [
        "Annotate signatures with basic type hints (",
        { code: "str" },
        ", ",
        { code: "int" },
        ", ",
        { code: "float" },
        ", ",
        { code: "-> None" },
        ")",
      ],
    },
    {
      id: "d4-pep8",
      label: [
        "Check PEP 8 spacing, 4-space indentation, 2 blank lines, and max 79-char lines",
      ],
    },
    {
      id: "d4-refactor",
      label: [
        "Refactor Converter & Geometry scripts with ",
        { code: "main()" },
        " isolation and commit cleanly",
      ],
    },
  ],
  recapBullets: [
    {
      lead: [{ strong: "Scope (LEGB):" }],
      body: [
        "Keep state local inside functions and put read-only defaults in ",
        { code: "UPPER_CASE" },
        " globals; pass parameters in and ",
        { code: "return" },
        " results out.",
      ],
    },
    {
      lead: [{ strong: "Docstrings (PEP 257):" }],
      body: [
        "Use ",
        { code: '"""Imperative one-line summary."""' },
        " on every public module and function.",
      ],
    },
    {
      lead: [{ strong: "Type Hints:" }],
      body: [
        "Write ",
        { code: "def fn(x: float = 1.0) -> float:" },
        " for IDE/static safety—remember Python doesn't enforce them at runtime.",
      ],
    },
    {
      lead: [{ strong: "PEP 8 Formatting:" }],
      body: [
        "4 spaces, ",
        { code: "<= 79" },
        " chars (72 for docstrings), 2 blank lines between top-level functions, spaces around ",
        { code: "=" },
        " when a type hint is present.",
      ],
    },
  ],
  cmdPlaceholder:
    "Jump to section (scope, legb, docstrings, hints, pep8, refactor, quiz...)",
  cmdItems: [
    { href: "/", tag: "Hub", title: "Back to Study Hub" },
    { href: "#scope", tag: "01 · Scope", title: "Local vs Global Scope (LEGB)" },
    { href: "#docstrings", tag: "02 · Docs", title: "PEP 257 Docstrings & Type Hints" },
    { href: "#pep8", tag: "03 · Style", title: "PEP 8 Formatting Rules" },
    { href: "#projects", tag: "04 · Labs", title: "Refactored Converter & Geometry" },
    { href: "#practice", tag: "05 · Check", title: "Quiz & Checklist" },
    { href: "/days/day-03-functions-return-defaults/", tag: "Previous", title: "Day 03: Functions & return" },
  ],
  pagerPrev: {
    href: "/days/day-03-functions-return-defaults/",
    dir: "<- Previous",
    title: "Day 03: Functions & return",
  },
  pagerNext: null,
};
