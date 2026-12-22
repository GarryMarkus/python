export default {
  slug: "day-13-error-handling-frequency-buckets",
  dayNumber: 13,
  track: "python",
  pageTitle: "Day 13: Error Handling & Frequency Buckets (#347 Top K Frequent)",
  description:
    "Handle runtime failures cleanly with try, except, ValueError, ZeroDivisionError, else, and finally, harden earlier CLI scripts, then solve #347 Top K Frequent Elements in O(n) using frequency buckets.",
  shortNavLabel: "13 · Exceptions & #347 Buckets",
  hubTitle: "Error Handling (try/except/else/finally) & DSA Day 4: #347 Frequency Buckets",
  hubSummary:
    "Catch narrow exceptions (ValueError, ZeroDivisionError), keep cleanup in finally, harden earlier scripts, and solve #347 Top K Frequent Elements in O(n) time.",
  keywords: [
    "try", "except", "else", "finally", "ValueError", "ZeroDivisionError",
    "exceptions", "error handling", "EAFP", "LBYL", "Counter", "most_common",
    "frequency buckets", "bucket sort", "347", "top k frequent elements",
    "238", "128", "DSA",
  ],
  metaChips: [
    { label: "DAY 13 · WEEK 2+", tone: "blue" },
    { label: "~1.5H SESSION" },
    { label: "3 FIGURES · #347 BUCKETS" },
  ],
  heroHeading: ["Error Handling & Frequency Buckets: #347 Top K Frequent"],
  heroLead: [
    "Part 1 covers Python exception handling (try, except, ValueError, ZeroDivisionError, else, finally) and hardening earlier CLI scripts. Part 2 solves #347 Top K Frequent Elements in O(n) using frequency buckets, and queues #238 and #128 for next week.",
  ],
  dividerLabel: "PART 01 · EXCEPTIONS & HARDENING",
  outline: [
    { href: "#exceptions", sideLabel: "01 · try / except / else / finally", pillLabel: "01 Exceptions", search: "try except else finally valueerror zerodivisionerror eafp lbyl" },
    { href: "#hardening", sideLabel: "02 · Hardening Earlier Scripts", pillLabel: "02 Harden", search: "safe divide split bill retry loop prompt" },
    { href: "#top-k-buckets", sideLabel: "03 · Frequency Buckets (#347)", pillLabel: "03 #347", search: "top k frequent elements counter bucket sort 347" },
    { href: "#next-week-queue", sideLabel: "04 · Next Week Queue (#238 & #128)", pillLabel: "04 Queue", search: "238 128 product array except self longest consecutive sequence" },
    { href: "#practice", sideLabel: "05 · Quiz & Checklist", pillLabel: "05 Quiz" },
  ],
  cmdPlaceholder: "Jump to try/except, ValueError, finally, hardening, #347 buckets or queue",
  quizTitle: "Quick Quiz & Day 13 Checklist",
  quizSectionNum: "05",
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
    {
      id: "d13-q4",
      question: ["4. In #347 bucket sort, why does ", { code: "buckets" }, " have exactly ", { code: "len(nums) + 1" }, " slots?"],
      options: [
        { label: ["Because no element can appear more than ", { code: "len(nums)" }, " times, so frequencies fit in indexes ", { code: "0..n" }, "."], correct: true },
        { label: ["Because the values inside ", { code: "nums" }, " are always between 0 and ", { code: "n" }, "."], correct: false },
        { label: ["To reserve extra room for sorting negative numbers."], correct: false },
      ],
      explanation: "Buckets are indexed by frequency (0 through n), not by element value, so negative or huge values work cleanly.",
    },
    {
      id: "d13-q5",
      question: ["5. What is the time complexity of the frequency-bucket solution for #347 Top K Frequent Elements?"],
      options: [
        { label: [{ code: "O(n)" }], correct: true },
        { label: [{ code: "O(n log n)" }], correct: false },
        { label: [{ code: "O(n^2)" }], correct: false },
      ],
      explanation: "Counting takes O(n), filling n + 1 buckets takes O(n), and scanning backward once takes O(n) total.",
    },
  ],
  checklistItems: [
    { id: "d13-try", label: ["Keep try blocks narrow and handle ValueError and ZeroDivisionError separately."] },
    { id: "d13-finally", label: ["Trace when else vs finally executes on both valid input and zero division."] },
    { id: "d13-harden", label: ["Harden one earlier CLI script (split bill or converter) with a retry loop."] },
    { id: "d13-347", label: ["Solve #347 Top K Frequent Elements in O(n) using frequency buckets."] },
    { id: "d13-queue", label: ["Bookmark #238 and #128 and pass python projects/day-13/check_day13.py."] },
  ],
  recapBullets: [
    { lead: [{ strong: "Narrow Exceptions" }], body: ["Catch specific errors (", { code: "ValueError" }, ", ", { code: "ZeroDivisionError" }, ") instead of a bare ", { code: "except:" }, " that hides real bugs."] },
    { lead: [{ strong: "else vs finally" }], body: [{ code: "else:" }, " runs only when ", { code: "try:" }, " succeeded; ", { code: "finally:" }, " always runs for cleanup or logging."] },
    { lead: [{ strong: "EAFP Mindset" }], body: ["Try the direct conversion/lookup and handle the expected failure rather than writing fragile pre-checks."] },
    { lead: [{ strong: "#347 Bucket Sort" }], body: ["Count frequencies in a dict, place values in ", { code: "buckets[freq]" }, ", and scan backward from ", { code: "n" }, " to ", { code: "1" }, " in ", { code: "O(n)" }, " time."] },
  ],
};
