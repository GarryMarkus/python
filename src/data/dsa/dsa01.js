export default {
  slug: "dsa-01-plain-english-complexity",
  dayNumber: 1,
  track: "dsa",
  contentFolder: "dsa",
  contentFile: "dsa01",
  pageTitle: "DSA 01: Complexity Basics",
  description:
    "Learn why algorithm speed is measured in steps instead of seconds, read Big-O growth classes O(1), O(log n), O(n), and O(n^2), and practice plain-English planning before coding.",
  shortNavLabel: "01 · Complexity Basics",
  hubTitle: "Complexity Basics",
  hubSummary:
    "Steps vs seconds, Big-O growth classes, plain-English planning, and O(1) vs O(n) warm-ups.",
  keywords: [
    "DSA", "Big-O", "steps", "time complexity", "plain English", "O(1)", "O(log n)", "O(n)", "O(n^2)",
    "constants", "parity", "edge cases", "string slicing",
    "codeforces", "4A", "watermelon", "71A", "way too long words", "2026-12-22",
  ],
  metaChips: [
    { label: "DSA 01 · COMPLEXITY", tone: "blue" },
    { label: "~45M–1H SESSION" },
    { label: "2 FIGURES · 2 LABS" },
  ],
  heroHeading: ["Complexity Basics"],
  heroLead: [
    "Paired with Day 09 (for loops & slicing) · Tue Dec 22. Learn how to measure code speed in computational steps, read core Big-O categories, plan in plain English, and solve O(1) and O(n) warm-ups.",
  ],
  dividerLabel: "DSA · MODULE 01",
  outline: [
    { href: "#steps-big-o", sideLabel: "01 · Steps & Big-O", pillLabel: "01 Big-O", search: "steps seconds big-o O(1) O(log n) O(n) O(n^2) constants" },
    { href: "#approach", sideLabel: "02 · Plain-English Planning", pillLabel: "02 Approach", search: "plain english edge cases boundary schedule" },
    { href: "#parity-check", sideLabel: "03 · Parity Checks (O(1))", pillLabel: "03 Parity", search: "4A watermelon even edge case 2" },
    { href: "#string-abbrev", sideLabel: "04 · String Slicing (O(n))", pillLabel: "04 Strings", search: "71A way too long words slicing abbreviate" },
    { href: "#extra-practice", sideLabel: "05 · Practice Drills", pillLabel: "05 Drills", search: "leap year array sum median chessboard exercises" },
    { href: "#practice", sideLabel: "06 · Quiz & Checklist", pillLabel: "06 Quiz" },
  ],
  cmdPlaceholder: "Jump to steps vs seconds, Big-O, constants, parity, slicing or drills",
  quizTitle: "Quick Quiz & DSA 01 Checklist",
  quizSectionNum: "06",
  quizQuestions: [
    {
      id: "dsa1-q1",
      question: ["1. Why measure algorithm speed in computational steps instead of seconds?"],
      options: [
        { label: ["Seconds vary by hardware, whereas step counts stay comparable across every computer."], correct: true },
        { label: ["Because Python cannot measure elapsed wall-clock time."], correct: false },
        { label: ["Because every computer executes exactly 1,000 steps per second."], correct: false },
      ],
      explanation: "If Operation A takes 5 steps and Operation B takes 500 steps, A beats B regardless of CPU speed.",
    },
    {
      id: "dsa1-q2",
      question: ["2. If an algorithm always runs 3 steps whether the input has 5 items or 5,000,000 items, what is its Big-O class?"],
      options: [
        { label: [{ code: "O(1)" }, " (constant time)"], correct: true },
        { label: [{ code: "O(3)" }], correct: false },
        { label: [{ code: "O(n)" }, " (linear time)"], correct: false },
      ],
      explanation: "Big-O drops constant multipliers and fixed numbers because growth does not depend on n.",
    },
    {
      id: "dsa1-q3",
      question: ["3. Why does ", { code: "can_split_watermelon(2)" }, " return ", { code: "False" }, " even though ", { code: "2 % 2 == 0" }, "?"],
      options: [
        { label: ["Because the only positive split is ", { code: "1 + 1" }, ", and neither part is even."], correct: true },
        { label: ["Because Python treats ", { code: "2" }, " as an odd integer."], correct: false },
        { label: ["Because modulo ", { code: "%" }, " fails on numbers below 4."], correct: false },
      ],
      explanation: "Checking weight > 2 catches the smallest even boundary before testing weight % 2 == 0.",
    },
    {
      id: "dsa1-q4",
      question: ["4. What is the time complexity of a loop that doubles ", { code: "placed_grains *= 2" }, " until reaching ", { code: "n" }, "?"],
      options: [
        { label: [{ code: "O(log n)" }, " (logarithmic time)"], correct: true },
        { label: [{ code: "O(n)" }, " (linear time)"], correct: false },
        { label: [{ code: "O(n^2)" }, " (quadratic time)"], correct: false },
      ],
      explanation: "Doubling each round reaches n in log2(n) steps — equivalent to repeatedly halving n until 1.",
    },
  ],
  checklistItems: [
    { id: "dsa1-english", label: ["Explain Big-O's key question ('if there are n elements, how many steps?') in your own words."] },
    { id: "dsa1-4a", label: ["Solve CF 4A (Watermelon, 800) with the w > 2 guard."] },
    { id: "dsa1-71a", label: ["Solve CF 71A (Way Too Long Words, 800) using indexing and len()."] },
    { id: "dsa1-drills", label: ["Classify the 4 practice snippets (leap year, sum, doubling, median) by Big-O."] },
    { id: "dsa1-tests", label: ["Pass python projects/dsa-01/check_dsa01.py cleanly."] },
  ],
  recapBullets: [
    { lead: [{ strong: "Steps, Not Seconds" }], body: ["Count computational steps so comparisons hold on any machine. Big-O asks: as n grows, how does the step count grow?"] },
    { lead: [{ strong: "Drop Constants" }], body: ["O(2n), O(4n), and O(n/2) are all O(n) because straight-line growth is a completely different category from curving O(n^2)."] },
    { lead: [{ strong: "O(log n) Intuition" }], body: ["How many times can you halve n until you reach 1? Doubling data size adds just one extra step (log2 1024 = 10)."] },
    { lead: [{ strong: "Plain English First" }], body: ["State the rule and test the smallest boundary case (like w = 2 or len = 10) before coding."] },
  ],
};
