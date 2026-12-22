export default {
  slug: "day-06-week-1-weekend-review",
  dayNumber: 6,
  track: "python",
  pageTitle: "Day 6: Week 1 Weekend Review — Rebuild 3 CLIs From Memory",
  description:
    "Close your notes and rebuild the Name & Bio Formatter, Unit & Currency Converter, and Split & Tip Calculator from memory with pure functions, doctests, and automated assertions.",
  shortNavLabel: "06 · Week 1 Weekend Review",
  hubTitle: "Weekend Review · Rebuild Bio Formatter, Converter & Split-Tip CLI",
  hubSummary:
    "Test your Week 1 recall by rebuilding all three core CLI scripts from a blank file, then verify every helper with doctests and assertions.",
  keywords: [
    "review", "weekend", "week 1", "recall", "from memory", "bio formatter",
    "converter", "split tip", "calculator", "casefold", "keyword-only",
    "divmod", "doctest", "assertions", "refactoring", "PEP 8",
  ],
  metaChips: [
    { label: "DAY 06 · WEEK 1", tone: "blue" },
    { label: "WEEKEND REVIEW" },
    { label: "3 FIGURES · 3 REBUILDS" },
  ],
  heroHeading: ["Week 1 Weekend Review: Rebuild 3 Core CLIs From Memory"],
  heroLead: [
    "Close your Day 1–5 tabs and rebuild your Name & Bio Formatter, Unit & Currency Converter, and Split & Tip Calculator from a blank file using pure functions, type hints, and automated checks.",
  ],
  dividerLabel: "WEEK 1 · WEEKEND REVIEW",
  outline: [
    { href: "#plan", sideLabel: "01 · Closed-book drill plan", pillLabel: "01 Plan", search: "recall doctest contract main test" },
    { href: "#bio-formatter", sideLabel: "02 · Name & Bio Formatter", pillLabel: "02 Bio", search: "strip title casefold split join handle" },
    { href: "#converter", sideLabel: "03 · Unit & Currency Converter", pillLabel: "03 Converter", search: "keyword-only default rate round constants" },
    { href: "#split-tip", sideLabel: "04 · Split & Tip Calculator", pillLabel: "04 Split & Tip", search: "cents divmod partition removeprefix ljust ValueError" },
    { href: "#self-check", sideLabel: "05 · Verify all 3 rebuilds", pillLabel: "05 Verify", search: "assert doctest test suite check_day06" },
    { href: "#practice", sideLabel: "06 · Quiz & Checklist", pillLabel: "06 Quiz" },
  ],
  cmdPlaceholder: "Jump to drill plan, bio, converter, split-tip, doctest or quiz",
  quizTitle: "Quick Quiz & Day 6 Checklist",
  quizSectionNum: "06",
  quizQuestions: [
    {
      id: "d6-q1",
      question: ["1. Why does ", { code: 'format_handle("Straße")' }, " return ", { code: '"@strasse"' }, " when using ", { code: ".casefold()" }, "?"],
      options: [
        { label: [{ code: ".casefold()" }, " removes all spaces before joining words."], correct: false },
        { label: [{ code: ".casefold()" }, " applies aggressive Unicode lowercase folding, turning ", { code: "ß" }, " into ", { code: "ss" }, "."], correct: true },
        { label: [{ code: ".title()" }, " converts ", { code: "ß" }, " into ASCII automatically."], correct: false },
      ],
      explanation: "str.casefold() handles nearly 300 Unicode code points differently from .lower(), including converting German sharp s (ß) to ss.",
    },
    {
      id: "d6-q2",
      question: ["2. Given ", { code: "def usd_to_inr(amount: float, *, rate: float = 83.5) -> float:" }, ", what happens on ", { code: "usd_to_inr(10, 85.0)" }, "?"],
      options: [
        { label: ["It returns ", { code: "850.0" }, " normally."], correct: false },
        { label: ["Python raises ", { code: "TypeError" }, " because ", { code: "rate" }, " is keyword-only."], correct: true },
        { label: ["Python ignores ", { code: "85.0" }, " and uses ", { code: "83.5" }, "."], correct: false },
      ],
      explanation: "Everything after the bare * in a function signature must be passed by keyword name, preventing swapped numeric arguments.",
    },
    {
      id: "d6-q3",
      question: ["3. What do ", { code: "base, extra = divmod(20, 8)" }, " bind to?"],
      options: [
        { label: [{ code: "base = 2.5" }, " and ", { code: "extra = 0" }], correct: false },
        { label: [{ code: "base = 2" }, " and ", { code: "extra = 4" }], correct: true },
        { label: [{ code: "base = 4" }, " and ", { code: "extra = 2" }], correct: false },
      ],
      explanation: "divmod(a, b) returns the (quotient, remainder) pair in one call, which unpacks cleanly into two variables.",
    },
    {
      id: "d6-q4",
      question: ["4. Why does ", { code: "parse_bill" }, " pad the fractional part of ", { code: '"$12.5"' }, " with ", { code: '.ljust(2, "0")' }, "?"],
      options: [
        { label: ["To turn ", { code: '"5"' }, " into ", { code: '"50"' }, " cents instead of ", { code: "5" }, " cents."], correct: true },
        { label: ["To round ", { code: "12.5" }, " up to ", { code: "13" }, " dollars."], correct: false },
        { label: ["To strip the dollar sign from the front of the string."], correct: false },
      ],
      explanation: "After partition('.'), '5' represents five tenths of a dollar (50 cents). Right-padding with zeros keeps the exact cent value.",
    },
    {
      id: "d6-q5",
      question: ["5. Which command runs the interactive ", { code: ">>>" }, " examples inside a module’s docstrings?"],
      options: [
        { label: [{ code: "python -m doctest -v bio_formatter.py" }], correct: true },
        { label: [{ code: "python -m venv bio_formatter.py" }], correct: false },
        { label: [{ code: "python -m pip test bio_formatter.py" }], correct: false },
      ],
      explanation: "The built-in doctest module executes >>> prompts embedded in docstrings and compares the printed results.",
    },
  ],
  checklistItems: [
    { id: "d6-bio", label: ["Rebuild Name & Bio Formatter from memory as pure typed functions."] },
    { id: "d6-conv", label: ["Rebuild Unit & Currency Converter using UPPER_CASE constants and keyword-only rate."] },
    { id: "d6-split", label: ["Rebuild Split & Tip Calculator in integer cents using divmod() and try/except ValueError."] },
    { id: "d6-doctest", label: ["Run python -m doctest -v on each script with zero failures."] },
    { id: "d6-check", label: ["Pass python projects/day-06/check_day06.py and commit cleanly to Git."] },
  ],
  recapBullets: [
    { lead: [{ strong: "Active Recall" }], body: ["Writing from a blank file exposes gaps that rereading hides. Keep solutions closed until your first run works."] },
    { lead: [{ strong: "Text Cleanup" }], body: ["Normalize names with ", { code: ".strip().title().split()" }, " and use ", { code: ".casefold()" }, " for Unicode-safe handles."] },
    { lead: [{ strong: "Safer Signatures" }], body: ["Place a bare ", { code: "*" }, " before optional tuning parameters like ", { code: "rate" }, " so callers cannot swap values by position."] },
    { lead: [{ strong: "Exact Money" }], body: ["Parse to integer cents, compute tips once, and unpack ", { code: "divmod(total, people)" }, " so every cent balances."] },
    { lead: [{ strong: "Built-in Verification" }], body: ["Combine ", { code: "doctest" }, " examples in docstrings with ", { code: "assert" }, " checks covering typical, blank, and error cases."] },
  ],
};
