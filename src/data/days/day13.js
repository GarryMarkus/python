export default {
  slug: "day-13-error-handling",
  dayNumber: 13,
  track: "python",
  pageTitle: "Day 13: Error Handling (try, except, ValueError, ZeroDivisionError, else, finally)",
  description:
    "Handle runtime failures cleanly with try, except, ValueError, ZeroDivisionError, else, and finally, and harden earlier CLI scripts.",
  shortNavLabel: "13 · Error Handling",
  hubTitle: "Error Handling (try, except, else, finally) & Script Hardening",
  hubSummary:
    "Catch narrow exceptions (ValueError, ZeroDivisionError), keep cleanup in finally, and harden earlier CLI scripts.",
  keywords: [
    "try", "except", "else", "finally", "ValueError", "ZeroDivisionError",
    "exceptions", "error handling", "EAFP", "LBYL", "hardening",
  ],
  metaChips: [
    { label: "DAY 13 · RELIABILITY", tone: "blue" },
    { label: "~45M SESSION" },
    { label: "1 FIGURE · 1 LAB" },
  ],
  heroHeading: ["Error Handling: try, except, else & finally"],
  heroLead: [
    "Catch narrow runtime exceptions (ValueError, ZeroDivisionError), separate clean follow-up logic into else, keep cleanup in finally, and harden earlier CLI scripts.",
  ],
  dividerLabel: "PART 01 · EXCEPTIONS & HARDENING",
  outline: [
    { href: "#exceptions", sideLabel: "01 · try / except / else / finally", pillLabel: "01 Exceptions", search: "try except else finally valueerror zerodivisionerror eafp lbyl" },
    { href: "#hardening", sideLabel: "02 · Hardening Earlier Scripts", pillLabel: "02 Harden", search: "safe divide split bill retry loop prompt" },
    { href: "#practice", sideLabel: "03 · Quiz & Checklist", pillLabel: "03 Quiz" },
  ],
  cmdPlaceholder: "Jump to try/except, ValueError, ZeroDivisionError, else, finally or hardening",
  quizTitle: "Quick Quiz & Day 13 Checklist",
  quizSectionNum: "03",
  quizQuestions: [
    {
      id: "d13-q1",
      question: ["1. When does the ", { code: "else" }, " block of a ", { code: "try / except / else / finally" }, " statement run?"],
      options: [
        { label: ["Only when the ", { code: "try" }, " block finishes without raising an exception."], correct: true },
        { label: ["Only when an ", { code: "except" }, " block catches an error."], correct: false },
        { label: ["Always, even if a ", { code: "return" }, " ran inside ", { code: "try" }, "."], correct: false },
      ],
      explanation: "else runs only on the clean path with no exception; finally is the block that always runs.",
    },
    {
      id: "d13-q2",
      question: ["2. Why put follow-up code like ", { code: "after_call()" }, " inside ", { code: "else:" }, " instead of at the bottom of ", { code: "try:" }, "?"],
      options: [
        { label: ["So ", { code: "except" }, " only guards the risky call and never swallows unrelated bugs in ", { code: "after_call()" }, "."], correct: true },
        { label: ["Because Python forbids more than one line inside ", { code: "try:" }, "."], correct: false },
        { label: ["To make ", { code: "after_call()" }, " run twice when an error occurs."], correct: false },
      ],
      explanation: "Narrow try blocks prevent hiding real bugs in code that should not have been caught by that except handler.",
    },
    {
      id: "d13-q3",
      question: ["3. Which exception does ", { code: "100 / 0" }, " raise vs ", { code: 'int("abc")' }, "?"],
      options: [
        { label: [{ code: "ZeroDivisionError" }, " vs ", { code: "ValueError" }], correct: true },
        { label: [{ code: "ValueError" }, " vs ", { code: "KeyError" }], correct: false },
        { label: [{ code: "TypeError" }, " vs ", { code: "ZeroDivisionError" }], correct: false },
      ],
      explanation: "Dividing by zero raises ZeroDivisionError; passing non-numeric text to int() or float() raises ValueError.",
    },
  ],
  checklistItems: [
    { id: "d13-try", label: ["Keep try blocks narrow and handle ValueError and ZeroDivisionError separately."] },
    { id: "d13-finally", label: ["Trace when else vs finally executes on both valid input and zero division."] },
    { id: "d13-harden", label: ["Harden one earlier CLI script (split bill or converter) with a retry loop."] },
    { id: "d13-tests", label: ["Pass python projects/day-13/check_day13.py cleanly."] },
  ],
  recapBullets: [
    { lead: [{ strong: "Narrow Exceptions" }], body: ["Catch specific errors (", { code: "ValueError" }, ", ", { code: "ZeroDivisionError" }, ") instead of a bare ", { code: "except:" }, " that hides real bugs."] },
    { lead: [{ strong: "else vs finally" }], body: [{ code: "else:" }, " runs only when ", { code: "try:" }, " succeeded; ", { code: "finally:" }, " always runs for cleanup or logging."] },
    { lead: [{ strong: "EAFP Mindset" }], body: ["Try the direct conversion/lookup and handle the expected failure rather than writing fragile pre-checks."] },
    { lead: [{ strong: "Companion DSA Module" }], body: ["#347 Top K Frequent Elements (frequency buckets) and next week's #238/#128 queue now live in Track 02 · DSA 05."] },
  ],
};
