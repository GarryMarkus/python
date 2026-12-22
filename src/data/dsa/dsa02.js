export default {
  slug: "dsa-02-hash-map-valid-anagram",
  dayNumber: 2,
  track: "dsa",
  contentFolder: "dsa",
  contentFile: "dsa02",
  pageTitle: "DSA 02: Hash Maps, Chaining & Frequency Counting",
  description:
    "Implement SimpleHashMap with buckets and separate chaining collision handling from scratch in Python, then verify anagrams in O(n) with frequency counting.",
  shortNavLabel: "02 · Hash Maps & Frequency Counting",
  hubTitle: "Hash Maps (Separate Chaining) & Frequency Counting",
  hubSummary:
    "Build a hash map from scratch with buckets, chaining, and load factor <= 0.7, then compare strings in O(n) using frequency counts.",
  keywords: [
    "DSA", "hash map", "SimpleHashMap", "buckets", "chaining", "collision",
    "load factor", "anagram", "valid anagram", "leetcode", "242", "frequency count",
  ],
  metaChips: [
    { label: "DSA 02 · HASHING", tone: "blue" },
    { label: "~1.25H SESSION" },
    { label: "2 FIGURES · 2 LABS" },
  ],
  heroHeading: ["Hash Maps, Chaining & Frequency Counting"],
  heroLead: [
    "Look under the hood of Python dicts by building SimpleHashMap with buckets and separate chaining, then apply O(n) frequency counting to anagram checks.",
  ],
  dividerLabel: "ARRAYS & HASHING · MODULE 02",
  outline: [
    { href: "#hash-map", sideLabel: "01 · Hash Maps & Separate Chaining", pillLabel: "01 HashMap", search: "bucket hash collision chaining load factor put get delete" },
    { href: "#valid-anagram", sideLabel: "02 · Frequency Counting & Anagrams", pillLabel: "02 Counting", search: "leetcode 242 anagram frequency dict sorted O(n)" },
    { href: "#practice", sideLabel: "03 · Quiz & Checklist", pillLabel: "03 Quiz" },
  ],
  cmdPlaceholder: "Jump to hash maps, buckets, chaining, load factor or frequency counting",
  quizTitle: "Quick Quiz & DSA 02 Checklist",
  quizSectionNum: "03",
  quizQuestions: [
    {
      id: "dsa2-q1",
      question: ["1. In ", { code: "SimpleHashMap" }, ", what happens when two different keys hash to the same bucket index?"],
      options: [
        { label: ["The second key overwrites the first key immediately."], correct: false },
        { label: ["Separate chaining appends both ", { code: "[key, value]" }, " pairs to that bucket's list and matches by key equality."], correct: true },
        { label: ["Python raises ", { code: "KeyError" }, " until the table is emptied."], correct: false },
      ],
      explanation: "Each bucket holds a list of [key, value] pairs. Lookup hashes to the bucket, then checks pair[0] == key linearly inside that bucket.",
    },
    {
      id: "dsa2-q2",
      question: ["2. Why does a hash table aim to keep its load factor (items / buckets) around ", { code: "0.7" }, " or lower?"],
      options: [
        { label: ["To keep bucket chains short so lookups stay ", { code: "O(1)" }, " on average without wasting excessive memory."], correct: true },
        { label: ["Because Python lists cannot hold more than 7 items."], correct: false },
        { label: ["To force every key into bucket index 0."], correct: false },
      ],
      explanation: "A crowded table creates long collision chains and degrades toward O(n); around 0.7 balances memory against fast O(1) average lookup.",
    },
    {
      id: "dsa2-q3",
      question: ["3. What is the time complexity of the frequency-count solution for #242 Valid Anagram vs sorting both strings?"],
      options: [
        { label: [{ code: "O(n)" }, " frequency count vs ", { code: "O(n log n)" }, " sorting."], correct: true },
        { label: [{ code: "O(n^2)" }, " frequency count vs ", { code: "O(1)" }, " sorting."], correct: false },
        { label: ["Both are always ", { code: "O(log n)" }, "."], correct: false },
      ],
      explanation: "Counting characters makes one pass over s and one pass over t (O(n) time), beating O(n log n) sorting on large strings.",
    },
  ],
  checklistItems: [
    { id: "dsa2-hm", label: ["Build SimpleHashMap with buckets + chaining and inspect colliding keys ('ab' and 'ba')."] },
    { id: "dsa2-242", label: ["Solve #242 Valid Anagram using an O(n) character frequency dictionary."] },
    { id: "dsa2-tests", label: ["Pass python projects/dsa-02/check_dsa02.py cleanly."] },
  ],
  recapBullets: [
    { lead: [{ strong: "Separate Chaining" }], body: ["A hash map maps keys to bucket indices with ", { code: "hash % capacity" }, " and stores colliding ", { code: "[key, value]" }, " pairs in the bucket list (worst-case ", { code: "O(n)" }, ", average ", { code: "O(1)" }, ")."] },
    { lead: [{ strong: "Load Factor" }], body: ["Keeping ", { code: "size / capacity <= 0.7" }, " keeps collision chains tiny while avoiding excessive empty buckets."] },
    { lead: [{ strong: "#242 Valid Anagram" }], body: ["Short-circuit when ", { code: "len(s) != len(t)" }, ", then count frequencies in a ", { code: "dict" }, " for clean ", { code: "O(n)" }, " verification."] },
  ],
};
