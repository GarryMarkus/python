export default {
  slug: "day-09-pytest-unit-testing",
  dayNumber: 9,
  track: "python",
  pageTitle: "Day 9: Unit Testing with pytest",
  description:
    "Write clean automated unit tests with pytest using assert, pytest.raises, and tmp_path to verify Calculator, Converter, and JSON persistence helpers.",
  shortNavLabel: "09 · Testing with pytest",
  hubTitle: "Unit Testing with pytest",
  hubSummary:
    "assert, pytest.raises, tmp_path, test suite for Calculator & Converter",
  keywords: [
    "pytest",
    "unit testing",
    "assert",
    "pytest.raises",
    "tmp_path",
    "fixtures",
    "edge cases",
    "test suite",
  ],
  metaChips: [
    { label: "DAY 09 · TESTING", tone: "blue" },
    { label: "BEGINNER" },
    { label: "1 TEST SUITE" },
  ],
  heroHeading: [
    "Unit Testing with ",
    { code: "pytest" },
  ],
  heroLead: [
    "Replace fragile manual re-typing with fast automated checks using ",
    { code: "assert" },
    ", ",
    { code: "pytest.raises" },
    ", and isolated temporary folders via ",
    { code: "tmp_path" },
    ".",
  ],
  dividerLabel: "AUTOMATED TESTING · 01 TO 03",
  outline: [
    { href: "#why-pytest", search: "unit tests assert pytest install", sideLabel: "01 · Unit Tests & assert", pillLabel: "01 Assert" },
    { href: "#pytest-tools", search: "pytest.raises tmp_path fixture", sideLabel: "02 · pytest.raises & tmp_path", pillLabel: "02 Tools" },
    { href: "#suite", search: "test_helpers calculator converter suite", sideLabel: "03 · Calculator & Converter Suite", pillLabel: "03 Suite" },
    { href: "#practice", search: "quiz checklist", sideLabel: "04 · Quiz & Checklist", pillLabel: "04 Quiz" },
  ],
  quizTitle: "Quick Quiz & Day 9 Checklist",
  quizSectionNum: "04",
  quizQuestions: [
    {
      id: "d9n-q1",
      question: ["1. How should a test function and file be named so ", { code: "pytest" }, " discovers them automatically?"],
      explanation: "pytest discovers files matching test_*.py and functions starting with test_.",
      options: [
        { label: [{ code: "test_*.py" }, " and ", { code: "def test_...():" }], correct: true },
        { label: [{ code: "check_*.py" }, " and ", { code: "def run_...():" }], correct: false },
        { label: ["Any filename with a ", { code: "main()" }, " function."], correct: false },
      ],
    },
    {
      id: "d9n-q2",
      question: ["2. How do you verify that ", { code: 'calculate(10, "/", 0)' }, " raises ", { code: "ZeroDivisionError" }, " in pytest?"],
      explanation: "with pytest.raises(ExceptionType): passes only when that exact exception occurs inside the block.",
      options: [
        { label: [{ code: "assert calculate(10, '/', 0) == ZeroDivisionError" }], correct: false },
        { label: [{ code: "with pytest.raises(ZeroDivisionError):" }], correct: true },
        { label: [{ code: "try: pass except: pass" }], correct: false },
      ],
    },
    {
      id: "d9n-q3",
      question: ["3. Why use pytest's built-in ", { code: "tmp_path" }, " fixture when testing file saving?"],
      explanation: "tmp_path gives each test a clean, disposable directory so tests never pollute or depend on real user files.",
      options: [
        { label: ["It isolates each test in a clean temporary folder that is cleaned up afterward."], correct: true },
        { label: ["It uploads test outputs to GitHub automatically."], correct: false },
        { label: ["It speeds up math operations inside Python."], correct: false },
      ],
    },
  ],
  checklistItems: [
    { id: "d9n-c1", label: ["Write test_ functions using plain assert checks for normal and edge inputs."] },
    { id: "d9n-c2", label: ["Verify expected exceptions cleanly using with pytest.raises(...)."] },
    { id: "d9n-c3", label: ["Test JSON persistence safely using tmp_path instead of real files."] },
    { id: "d9n-c4", label: ["Run pytest projects/day-09/test_helpers.py -v (or check_day09.py)."] },
  ],
  recapBullets: [
    { lead: ["Naming convention:"], body: ["Name files test_*.py and functions test_* so pytest finds them automatically."] },
    { lead: ["Error testing:"], body: ["Use with pytest.raises(ValueError): to prove invalid inputs fail loudly."] },
    { lead: ["Clean isolation:"], body: ["Use tmp_path for file/JSON tests so runs never interfere with real data."] },
  ],
};
