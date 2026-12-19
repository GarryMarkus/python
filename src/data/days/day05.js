export default {
  slug: "day-05-smart-greeter-split-tip-calculator",
  dayNumber: 5,
  track: "python",
  pageTitle: "Day 5: Smart Greeter CLI and Interactive Split & Tip Calculator",
  description:
    "Build two Python command-line programs. Practice function design, scope, docstrings, type hints and PEP 8, then test blank names and uneven bill splits.",
  shortNavLabel: "05 · Greeter & Tip Calculator",
  hubTitle: "Practice Day · Smart Greeter CLI and Interactive Split & Tip Calculator",
  hubSummary:
    "Refactor your first two scripts into typed functions. Test messy input and share a bill down to the last cent.",
  keywords: [
    "practice", "week 1", "CS50P", "functions", "scope", "docstrings",
    "type hints", "PEP 8", "greeter", "split bill", "tip calculator", "divmod",
  ],
  preview: {
    shortTitle: "Greeter & Tips",
    panelTitle: "Day 05: Split the Bill",
    imageSrc: "/images/python-split-cents.svg",
    imageAlt: "Three people pay $3.84, $3.83 and $3.83 to cover an $11.50 bill.",
    prompt: "What does divmod(1150, 3) return?",
    hint: "Count whole cents per person, then count what remains.",
    answer: "(383, 1)",
    explanation: "Each share starts at 383 cents. One diner adds the last cent.",
  },
  metaChips: [
    { label: "DAY 05 // WEEK 1", tone: "blue" },
    { label: "PRACTICE DAY" },
    { label: "2 FIGURES · 2 PROJECTS" },
  ],
  heroHeading: ["Smart Greeter CLI and Interactive Split & Tip Calculator"],
  heroLead: [
    "Rebuild your Day 1 greeting and Day 2 calculator with small, typed functions. By the end you’ll be able to test both programs without typing a single answer into a prompt.",
  ],
  dividerLabel: "WEEK 1 · PRACTICE DAY",
  outline: [
    { href: "#plan", sideLabel: "01 · Plan the functions", pillLabel: "01 Plan", search: "CS50P scope local return main" },
    { href: "#greeter", sideLabel: "02 · Smart Greeter CLI", pillLabel: "02 Greeter", search: "name strings default arguments" },
    { href: "#calculator", sideLabel: "03 · Split & Tip Calculator", pillLabel: "03 Split & Tip", search: "bill cents divmod rounding validation" },
    { href: "#review", sideLabel: "04 · Test and review", pillLabel: "04 Tests", search: "assert docstrings type hints PEP 8 style" },
    { href: "#practice", sideLabel: "05 · Quiz & Checklist", pillLabel: "05 Quiz" },
  ],
  cmdPlaceholder: "Jump to scope, greeter, tip, tests, PEP 8 or quiz",
  quizTitle: "Quick Quiz & Day 5 Checklist",
  quizSectionNum: "05",
  quizQuestions: [
    {
      id: "d5-q1",
      question: ["1. Which design lets you check a greeting without simulating keyboard input?"],
      options: [
        { label: ["Read the name from a global variable."], correct: false },
        { label: ["Call ", { code: "input()" }, " inside ", { code: "greet()" }, "."], correct: false },
        { label: ["Pass the name as an argument and return a string."], correct: true },
      ],
      explanation: "A caller can supply a name directly and compare the returned text with the expected greeting.",
    },
    {
      id: "d5-q2",
      question: ["2. If ", { code: "goal" }, " is local to ", { code: "main()" }, ", how should a separate function get it?"],
      options: [
        { label: ["Give the function a parameter and pass the value."], correct: true },
        { label: ["Use the name directly because main called the function."], correct: false },
        { label: ["Declare the variable in a docstring."], correct: false },
      ],
      explanation: "A separate function cannot read its caller’s local names. An argument supplies the value explicitly.",
    },
    {
      id: "d5-q3",
      question: ["3. Which default parameter follows PEP 8 and tells readers the tip is a whole percentage?"],
      options: [
        { label: [{ code: "percent = int" }], correct: false },
        { label: [{ code: "percent: int = 15" }], correct: true },
        { label: [{ code: "percent :int=15" }], correct: false },
      ],
      explanation: "The annotation follows the colon. A typed default uses a space on each side of the equals sign.",
    },
    {
      id: "d5-q4",
      question: ["4. Where should the docstring explaining the two results of ", { code: "split_bill" }, " go?"],
      options: [
        { label: ["As the first statement inside the function."], correct: true },
        { label: ["In a comment after the return statement."], correct: false },
        { label: ["In the prompt for the number of people."], correct: false },
      ],
      explanation: "Python stores the first string statement as the function’s docstring, which help() can display.",
    },
    {
      id: "d5-q5",
      question: ["5. Four diners share 1,001 cents. Which split accounts for every cent?"],
      options: [
        { label: ["Four payments of $2.50"], correct: false },
        { label: ["Four payments of $2.51"], correct: false },
        { label: ["One payment of $2.51 and three of $2.50"], correct: true },
      ],
      explanation: "divmod(1001, 4) gives (250, 1). Add the extra cent to just one share.",
    },
  ],
  checklistItems: [
    { id: "d5-plan", label: ["Write the input and return type of each helper before coding."] },
    { id: "d5-greet", label: ["Run the greeter with mixed case, a blank name and an unknown time."] },
    { id: "d5-split", label: ["Split $10 with a 15% tip three ways and verify the sum."] },
    { id: "d5-errors", label: ["Test an invalid bill and zero diners without a traceback."] },
    { id: "d5-review", label: ["Run the assertions and review scope, docstrings, type hints and PEP 8."] },
  ],
  recapBullets: [
    { lead: [{ strong: "Scope" }], body: ["Keep each run’s answers local to ", { code: "main()" }, " and pass them to helpers."] },
    { lead: [{ strong: "Contracts" }], body: ["Hints describe types. A docstring explains meaning, units and return values. Validate user input in code."] },
    { lead: [{ strong: "Money" }], body: ["Round the tip once in cents, then divide the total and distribute any remainder."] },
    { lead: [{ strong: "Tests" }], body: ["Check a typical input, a boundary and an error for each program."] },
  ],
};
