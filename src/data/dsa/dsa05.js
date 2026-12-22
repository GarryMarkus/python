export default {
  slug: "dsa-05-frequency-buckets-top-k",
  dayNumber: 5,
  track: "dsa",
  contentFolder: "dsa",
  contentFile: "dsa05",
  pageTitle: "DSA 05: Frequency Buckets (#347 Top K Frequent Elements)",
  description:
    "Solve LeetCode #347 Top K Frequent Elements in O(n) time using frequency bucket sort, compare with collections.Counter, and queue #238 & #128.",
  shortNavLabel: "05 · #347 Frequency Buckets",
  hubTitle: "Frequency Buckets · #347 Top K Frequent Elements & Next Queue",
  hubSummary:
    "Solve #347 in O(n) using frequency-indexed buckets, compare with Counter.most_common(), and preview #238 & #128.",
  keywords: [
    "DSA", "Counter", "most_common", "frequency buckets", "bucket sort",
    "347", "top k frequent elements", "238", "128",
  ],
  metaChips: [
    { label: "DSA 05 · BUCKETS", tone: "blue" },
    { label: "~45M SESSION" },
    { label: "2 FIGURES · #347" },
  ],
  heroHeading: ["Frequency Buckets: #347 Top K Frequent Elements"],
  heroLead: [
    "Beat O(n log n) sorting by indexing buckets directly by frequency to solve #347 Top K Frequent Elements in O(n) time, and preview #238 and #128 for next week.",
  ],
  dividerLabel: "ARRAYS & HASHING · MODULE 05",
  outline: [
    { href: "#top-k-buckets", sideLabel: "01 · Frequency Buckets (#347)", pillLabel: "01 #347", search: "top k frequent elements counter bucket sort 347" },
    { href: "#next-week-queue", sideLabel: "02 · Next Week Queue (#238 & #128)", pillLabel: "02 Queue", search: "238 128 product array except self longest consecutive sequence" },
    { href: "#practice", sideLabel: "03 · Quiz & Checklist", pillLabel: "03 Quiz" },
  ],
  cmdPlaceholder: "Jump to Counter, bucket sort, #347, #238 or #128",
  quizTitle: "Quick Quiz & DSA 05 Checklist",
  quizSectionNum: "03",
  quizQuestions: [
    {
      id: "dsa5-q1",
      question: ["1. In #347 bucket sort, why does ", { code: "buckets" }, " have exactly ", { code: "len(nums) + 1" }, " slots?"],
      options: [
        { label: ["Because no element can appear more than ", { code: "len(nums)" }, " times, so frequencies fit in indexes ", { code: "0..n" }, "."], correct: true },
        { label: ["Because the values inside ", { code: "nums" }, " are always between 0 and ", { code: "n" }, "."], correct: false },
        { label: ["To reserve extra room for sorting negative numbers."], correct: false },
      ],
      explanation: "Buckets are indexed by frequency (0 through n), not by element value, so negative or huge values work cleanly.",
    },
    {
      id: "dsa5-q2",
      question: ["2. What is the time complexity of the frequency-bucket solution for #347 Top K Frequent Elements?"],
      options: [
        { label: [{ code: "O(n)" }], correct: true },
        { label: [{ code: "O(n log n)" }], correct: false },
        { label: [{ code: "O(n^2)" }], correct: false },
      ],
      explanation: "Counting takes O(n), filling n + 1 buckets takes O(n), and scanning backward once takes O(n) total.",
    },
    {
      id: "dsa5-q3",
      question: ["3. In ", { code: "collections.Counter" }, ", what does ", { code: "ct.most_common(3)" }, " return?"],
      options: [
        { label: ["A list of up to 3 ", { code: "(item, count)" }, " tuples ordered from highest count."], correct: true },
        { label: ["A single integer sum of the top 3 counts."], correct: false },
        { label: ["Every key tied in the top 3 counts, even if that exceeds 3 items."], correct: false },
      ],
      explanation: "most_common(k) always caps its list of (item, count) tuples at k entries even when counts tie.",
    },
  ],
  checklistItems: [
    { id: "dsa5-347", label: ["Solve #347 Top K Frequent Elements in O(n) using frequency buckets."] },
    { id: "dsa5-queue", label: ["Bookmark #238 and #128 to preview for next week."] },
    { id: "dsa5-tests", label: ["Pass python projects/dsa-05/check_dsa05.py cleanly."] },
  ],
  recapBullets: [
    { lead: [{ strong: "Counter Shortcut" }], body: ["Use ", { code: "collections.Counter(nums).most_common(k)" }, " in everyday scripts for quick tallying."] },
    { lead: [{ strong: "#347 Bucket Sort" }], body: ["Count frequencies in a dict, place values in ", { code: "buckets[freq]" }, ", and scan backward from ", { code: "n" }, " to ", { code: "1" }, " in ", { code: "O(n)" }, " time."] },
    { lead: [{ strong: "Next Queue" }], body: ["Preview #238 (prefix/suffix products without division) and #128 (set streak starts)."] },
  ],
};
