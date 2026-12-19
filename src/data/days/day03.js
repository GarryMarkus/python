export default {
  slug: "day-03-functions-return-defaults",
  dayNumber: 3,
  dayCode: "DAY 03",
  pillCode: "TRACK 01 · D03",
  track: "python",
  pageTitle: "Day 3: Functions (def), Parameters, return & Defaults",
  description:
    "Day 3 study notes: Custom functions with def, parameters vs arguments, return values vs print() side effects, default arguments, and 2 modular Python scripts.",
  shortNavLabel: "03 · Functions & return",
  hubTitle: "Custom Functions (def), return vs print & Defaults",
  hubSummary:
    "def, parameters vs arguments, return vs side effects, default args, 2 Modular Scripts",
  keywords: [
    "function",
    "def",
    "parameter",
    "argument",
    "docstring",
    "return",
    "print",
    "side effect",
    "none",
    "default argument",
    "mutable default",
    "converter",
    "geometry",
    "main",
  ],
  metaChips: [
    { label: "DAY 03 // PYTHON CORE", tone: "blue" },
    { label: "BEGINNER" },
    { label: "2 DIAGRAMS · 2 SCRIPTS" },
  ],
  heroHeading: [
    "Custom Functions (",
    { code: "def" },
    "), Parameters, ",
    { code: "return" },
    " & Default Arguments",
  ],
  heroLead: [
    "Stop repeating the same lines of code over and over. Learn how to bundle reusable logic into clean ",
    { code: "def" },
    " functions, understand why ",
    { code: "return" },
    " beats ",
    { code: "print()" },
    " inside helpers, use default arguments safely, and build 2 modular scripts.",
  ],
  dividerLabel: "CORE CONCEPTS · 01 TO 03",
  buildDividerLabel: "BUILD & CHECK · 04 TO 05",
  outline: [
    { href: "#functions", sideLabel: "01 · def & Parameters", pillLabel: "01 def" },
    { href: "#return-vs-print", sideLabel: "02 · return vs print()", pillLabel: "02 Return" },
    { href: "#defaults", sideLabel: "03 · Default Arguments", pillLabel: "03 Defaults" },
    { href: "#projects", sideLabel: "04 · 2 Modular Scripts", pillLabel: "04 Scripts" },
    { href: "#practice", sideLabel: "05 · Quiz & Checklist", pillLabel: "05 Quiz" },
  ],
  quizTitle: "Quick Quiz & Day 3 Checklist",
  quizSectionNum: "05",
  quizQuestions: [
    {
      id: "d3-q1",
      question: [
        "1. If a function uses ",
        { code: "print(a + b)" },
        " without ",
        { code: "return" },
        ", what does ",
        { code: "x = add(2, 3)" },
        " store in ",
        { code: "x" },
        "?",
      ],
      explanation:
        "A function without a return statement returns None by default.",
      options: [
        { label: [{ code: "5" }], correct: false },
        { label: [{ code: "None" }], correct: true },
        { label: [{ code: '"5"' }], correct: false },
      ],
    },
    {
      id: "d3-q2",
      question: ["2. Which function signature is valid in Python?"],
      explanation:
        "Parameters with default values must come after parameters without defaults.",
      options: [
        { label: [{ code: "def calc(rate=1.5, price):" }], correct: false },
        { label: [{ code: "def calc(price, rate=1.5):" }], correct: true },
        { label: [{ code: "function calc(price, rate=1.5):" }], correct: false },
      ],
    },
    {
      id: "d3-q3",
      question: [
        "3. Given ",
        { code: "def area(w, h=1.0): return w * h" },
        ", what does ",
        { code: "area(4)" },
        " return?",
      ],
      explanation:
        "Calling area(4) uses the default height=1.0, giving 4 * 1.0 = 4.0.",
      options: [
        { label: [{ code: "TypeError" }], correct: false },
        { label: [{ code: "4.0" }], correct: true },
        { label: [{ code: "5.0" }], correct: false },
      ],
    },
    {
      id: "d3-q4",
      question: [
        "4. Why should you avoid ",
        { code: "def add_item(x, items=[]):" },
        "?",
      ],
      explanation:
        "Default values are evaluated once at def time, so a default [] list is shared across calls. Use None instead.",
      options: [
        { label: ["Python does not allow lists inside functions"], correct: false },
        {
          label: [
            "The same default list is shared and keeps growing across function calls",
          ],
          correct: true,
        },
        { label: ["It converts the list into a tuple"], correct: false },
      ],
    },
    {
      id: "d3-q5",
      question: [
        "5. Where does Python store a function's triple-quoted docstring?",
      ],
      explanation:
        "Triple-quoted docstrings placed right inside def are stored on fn.__doc__ and shown by help(fn).",
      options: [
        { label: [{ code: "fn.__doc__" }], correct: true },
        { label: [{ code: "fn.__return__" }], correct: false },
        { label: [{ code: "fn.__print__" }], correct: false },
      ],
    },
  ],
  checklistIds: ["d3-def", "d3-return", "d3-defaults", "d3-scripts", "d3-venv-git"],
  checklistItems: [
    {
      id: "d3-def",
      label: [
        "Write custom functions with ",
        { code: "def" },
        ", parameters, and docstrings",
      ],
    },
    {
      id: "d3-return",
      label: [
        "Practice returning values with ",
        { code: "return" },
        " instead of ",
        { code: "print()" },
        " inside helpers",
      ],
    },
    {
      id: "d3-defaults",
      label: [
        "Use default arguments safely (and avoid mutable ",
        { code: "[]" },
        " defaults)",
      ],
    },
    {
      id: "d3-scripts",
      label: [
        "Build & run ",
        { code: "unit_currency_converter.py" },
        " and ",
        { code: "geometry_helper.py" },
      ],
    },
    {
      id: "d3-venv-git",
      label: [
        "Verify active ",
        { code: ".venv" },
        " and push Day 3 scripts & notes to GitHub",
      ],
    },
  ],
  recapBullets: [
    {
      lead: [{ strongCode: "def" }, { strong: " & Parameters:" }],
      body: [
        "Bundle reusable logic under a clear function name; document it with a ",
        { code: '"""docstring"""' },
        ".",
      ],
    },
    {
      lead: [{ strongCode: "return" }, { strong: " vs " }, { strongCode: "print()" }, { strong: ":" }],
      body: [
        { code: "print()" },
        " displays text and returns ",
        { code: "None" },
        "; ",
        { code: "return" },
        " hands a usable value back to the caller.",
      ],
    },
    {
      lead: [{ strong: "Default Arguments:" }],
      body: [
        "Place optional defaults (like ",
        { code: "rate=83.5" },
        ") after required parameters, and never use mutable lists/dicts as defaults.",
      ],
    },
    {
      lead: [{ strong: "Modular Layout + Live Check:" }],
      body: [
        "Keep helpers pure (",
        { code: "return" },
        ") and handle ",
        { code: "input()" },
        "/",
        { code: "print()" },
        " inside ",
        { code: "main()" },
        "; verify ",
        { code: ".venv" },
        " is active and push to ",
        { code: "origin main" },
        ".",
      ],
    },
  ],
  cmdPlaceholder:
    "Jump to section (def, return, defaults, converter, geometry, quiz...)",
  cmdItems: [
    { href: "/", tag: "Hub", title: "Back to Study Hub" },
    { href: "#functions", tag: "01 · Functions", title: "def & Parameters" },
    { href: "#return-vs-print", tag: "02 · Return", title: "return vs print()" },
    { href: "#defaults", tag: "03 · Defaults", title: "Default Arguments" },
    { href: "#projects", tag: "04 · Labs", title: "Converter & Geometry Scripts" },
    { href: "#practice", tag: "05 · Check", title: "Quiz & Checklist" },
    { href: "/days/day-02-numbers-arithmetic-rounding/", tag: "Previous", title: "Day 02: Numbers & Math" },
  ],
  pagerPrev: {
    href: "/days/day-02-numbers-arithmetic-rounding/",
    dir: "<- Previous",
    title: "Day 02: Numbers & round()",
  },
  pagerNext: {
    href: "/days/day-04-scope-docstrings-typing-pep8/",
    dir: "Next ->",
    title: "Day 04: Scope, Hints & PEP 8",
  },
};
