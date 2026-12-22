export default {
  slug: "day-10-lists-hashmap-valid-anagram",
  dayNumber: 10,
  track: "python",
  pageTitle: "Day 10: Lists, Watchlist, SimpleHashMap & #242 Valid Anagram",
  description:
    "Master Python lists (.append, .pop, .sort, enumerate, list comprehensions) with a Watchlist helper — then build SimpleHashMap with separate chaining and solve LeetCode #242 Valid Anagram.",
  shortNavLabel: "10 · Lists, HashMap & #242",
  hubTitle: "Python + DSA Day 2 · Lists, SimpleHashMap & #242",
  hubSummary:
    "Build an in-memory Watchlist with list methods and comprehensions, implement a chaining hash map from scratch, and solve #242 Valid Anagram in O(n).",
  keywords: [
    "lists", "append", "pop", "sort", "enumerate", "list comprehension", "listcomp",
    "watchlist", "DSA", "hash map", "SimpleHashMap", "buckets", "chaining", "collision",
    "load factor", "anagram", "valid anagram", "leetcode", "242", "frequency count",
  ],
  metaChips: [
    { label: "DAY 10 · PY + DSA 02", tone: "blue" },
    { label: "~2.25H SESSION" },
    { label: "3 FIGURES · 3 LABS" },
  ],
  heroHeading: ["Lists, SimpleHashMap & DSA Day 2: #242 Valid Anagram"],
  heroLead: [
    "Part 1 covers Python lists (.append, .pop, .sort, enumerate, list comprehensions) with a Watchlist helper. Part 2 builds a SimpleHashMap using buckets + chaining and solves LeetCode #242 Valid Anagram in O(n) time.",
  ],
  dividerLabel: "PART 01 · PYTHON LISTS & WATCHLIST",
  outline: [
    { href: "#lists", sideLabel: "01 · Lists & Watchlist Helper", pillLabel: "01 Lists", search: "append pop sort enumerate comprehension watchlist" },
    { href: "#hash-map", sideLabel: "02 · SimpleHashMap & Chaining", pillLabel: "02 HashMap", search: "bucket hash collision chaining load factor put get delete" },
    { href: "#valid-anagram", sideLabel: "03 · #242 Valid Anagram", pillLabel: "03 #242", search: "leetcode 242 anagram frequency dict sorted O(n)" },
    { href: "#practice", sideLabel: "04 · Quiz & Checklist", pillLabel: "04 Quiz" },
  ],
  cmdPlaceholder: "Jump to lists, enumerate, comprehension, watchlist, SimpleHashMap, chaining or #242",
  quizTitle: "Quick Quiz & Day 10 Checklist",
  quizSectionNum: "04",
  quizQuestions: [
    {
      id: "d10-q1",
      question: ["1. What is the key difference between ", { code: "items.sort()" }, " and ", { code: "sorted(items)" }, "?"],
      options: [
        { label: [{ code: "items.sort()" }, " mutates the list in place and returns ", { code: "None" }, "; ", { code: "sorted(items)" }, " returns a new list."], correct: true },
        { label: [{ code: "sorted(items)" }, " mutates the list in place and only works on strings."], correct: false },
        { label: ["Both return a new sorted tuple."], correct: false },
      ],
      explanation: "Python signals in-place mutation by returning None from list.sort(), whereas sorted() leaves the original iterable untouched.",
    },
    {
      id: "d10-q2",
      question: ["2. Why use ", { code: "enumerate(items, start=1)" }, " when printing a numbered Watchlist?"],
      options: [
        { label: ["It pairs each item with a 1-based counter cleanly without managing a manual index variable."], correct: true },
        { label: ["It sorts the list alphabetically before printing."], correct: false },
        { label: ["It converts the list into a dictionary automatically."], correct: false },
      ],
      explanation: "enumerate(iterable, start=1) yields (1, item0), (2, item1), ... cleanly in one readable loop header.",
    },
    {
      id: "d10-q3",
      question: ["3. In ", { code: "SimpleHashMap" }, ", what happens when two different keys hash to the same bucket index?"],
      options: [
        { label: ["The second key overwrites the first key immediately."], correct: false },
        { label: ["Separate chaining appends both ", { code: "[key, value]" }, " pairs to that bucket's list and matches by key equality."], correct: true },
        { label: ["Python raises ", { code: "KeyError" }, " until the table is emptied."], correct: false },
      ],
      explanation: "Each bucket holds a list of [key, value] pairs. Lookup hashes to the bucket, then checks pair[0] == key linearly inside that bucket.",
    },
    {
      id: "d10-q4",
      question: ["4. Why does a hash table aim to keep its load factor (items / buckets) around ", { code: "0.7" }, " or lower?"],
      options: [
        { label: ["To keep bucket chains short so lookups stay ", { code: "O(1)" }, " on average without wasting excessive memory."], correct: true },
        { label: ["Because Python lists cannot hold more than 7 items."], correct: false },
        { label: ["To force every key into bucket index 0."], correct: false },
      ],
      explanation: "A crowded table creates long collision chains and degrades toward O(n); around 0.7 balances memory against fast O(1) average lookup.",
    },
    {
      id: "d10-q5",
      question: ["5. What is the time complexity of the frequency-count solution for #242 Valid Anagram vs sorting both strings?"],
      options: [
        { label: [{ code: "O(n)" }, " frequency count vs ", { code: "O(n log n)" }, " sorting."], correct: true },
        { label: [{ code: "O(n^2)" }, " frequency count vs ", { code: "O(1)" }, " sorting."], correct: false },
        { label: ["Both are always ", { code: "O(log n)" }, "."], correct: false },
      ],
      explanation: "Counting characters makes one pass over s and one pass over t (O(n) time), beating O(n log n) sorting on large strings.",
    },
  ],
  checklistItems: [
    { id: "d10-lists", label: ["Practice .append(), .pop(), .sort(), enumerate(), and a one-line list comprehension."] },
    { id: "d10-watch", label: ["Run watchlist.py and confirm case-insensitive sort and filtering work."] },
    { id: "d10-hm", label: ["Build SimpleHashMap with buckets + chaining and inspect colliding keys ('ab' and 'ba')."] },
    { id: "d10-242", label: ["Solve #242 Valid Anagram using an O(n) character frequency dictionary."] },
    { id: "d10-tests", label: ["Pass python projects/day-10/check_day10.py and commit Day 10 scripts."] },
  ],
  recapBullets: [
    { lead: [{ strong: "List Toolkit" }], body: ["Use ", { code: ".append()" }, " / ", { code: ".pop()" }, " to update ends, ", { code: ".sort(key=str.casefold)" }, " to sort in place, ", { code: "enumerate()" }, " for numbering, and listcomps when your explicit goal is building a new list."] },
    { lead: [{ strong: "Separate Chaining" }], body: ["A hash map maps keys to bucket indices with ", { code: "hash % capacity" }, " and stores colliding ", { code: "[key, value]" }, " pairs in the bucket list (worst-case ", { code: "O(n)" }, ", average ", { code: "O(1)" }, ")."] },
    { lead: [{ strong: "Load Factor" }], body: ["Keeping ", { code: "size / capacity <= 0.7" }, " keeps collision chains tiny while avoiding excessive empty buckets."] },
    { lead: [{ strong: "#242 Valid Anagram" }], body: ["Short-circuit when ", { code: "len(s) != len(t)" }, ", then count frequencies in a ", { code: "dict" }, " for clean ", { code: "O(n)" }, " verification."] },
  ],
};
