export default {
  slug: "day-08-csv-json-persistence",
  dayNumber: 8,
  track: "python",
  pageTitle: "Day 8: CSV & JSON Persistence",
  description:
    "Read and write structured data safely using Python's csv module (DictReader/DictWriter) and json module (dump, load, JSONDecodeError), then build a persistent JSON Expense helper.",
  shortNavLabel: "08 · CSV & JSON Persistence",
  hubTitle: "CSV & JSON Persistence",
  hubSummary:
    "csv.DictReader/DictWriter, json.dump/load/JSONDecodeError, Expense Tracker",
  keywords: [
    "csv",
    "DictReader",
    "DictWriter",
    "json",
    "json.dump",
    "json.load",
    "JSONDecodeError",
    "persistence",
    "bookmarks",
    "expense tracker",
  ],
  metaChips: [
    { label: "DAY 08 · STRUCTURED DATA", tone: "blue" },
    { label: "BEGINNER" },
    { label: "1 FIGURE · 2 SCRIPTS" },
  ],
  heroHeading: [
    "CSV & ",
    { code: "JSON" },
    " Persistence",
  ],
  heroLead: [
    "Move beyond plain text lines by saving real tables with ",
    { code: "csv" },
    " and nested structured records with ",
    { code: "json" },
    ", handling missing or corrupted files safely.",
  ],
  dividerLabel: "STRUCTURED FILES · 01 TO 03",
  outline: [
    { href: "#csv", search: "csv DictReader DictWriter newline comma", sideLabel: "01 · CSV Tables", pillLabel: "01 CSV" },
    { href: "#json", search: "json dump load JSONDecodeError", sideLabel: "02 · JSON & Corrupt Files", pillLabel: "02 JSON" },
    { href: "#projects", search: "expense tracker bookmark helper", sideLabel: "03 · JSON Expense Helper", pillLabel: "03 Scripts" },
    { href: "#practice", search: "quiz checklist", sideLabel: "04 · Quiz & Checklist", pillLabel: "04 Quiz" },
  ],
  quizTitle: "Quick Quiz & Day 8 Checklist",
  quizSectionNum: "04",
  quizQuestions: [
    {
      id: "d8n-q1",
      question: ["1. Why use ", { code: "csv.DictReader" }, " instead of ", { code: 'line.split(",")' }, "?"],
      explanation: "Fields like \"Tea, Lemon\" contain commas inside quotes; the csv module parses quoted values properly.",
      options: [
        { label: ["It handles quoted commas and maps columns by header name."], correct: true },
        { label: ["It saves files in binary format."], correct: false },
        { label: ["It automatically deletes duplicate rows."], correct: false },
      ],
    },
    {
      id: "d8n-q2",
      question: ["2. Which exception does ", { code: "json.load()" }, " raise when a file contains broken JSON?"],
      explanation: "Catching json.JSONDecodeError lets your app recover gracefully instead of crashing on malformed data.",
      options: [
        { label: [{ code: "json.JSONDecodeError" }], correct: true },
        { label: [{ code: "ZeroDivisionError" }], correct: false },
        { label: [{ code: "KeyError" }], correct: false },
      ],
    },
    {
      id: "d8n-q3",
      question: ["3. What does ", { code: "indent=2" }, " do inside ", { code: "json.dump(data, file, indent=2)" }, "?"],
      explanation: "indent=2 pretty-prints JSON across multiple indented lines so humans can inspect and debug it easily.",
      options: [
        { label: ["Compresses the file into a single line."], correct: false },
        { label: ["Pretty-prints the JSON with 2-space indentation."], correct: true },
        { label: ["Limits the list to 2 records."], correct: false },
      ],
    },
  ],
  checklistItems: [
    { id: "d8n-c1", label: ["Write and read CSV rows with DictWriter/DictReader using newline=''."] },
    { id: "d8n-c2", label: ["Save and load lists of dicts with json.dump() and json.load()."] },
    { id: "d8n-c3", label: ["Recover cleanly from missing files and json.JSONDecodeError."] },
    { id: "d8n-c4", label: ["Pass python projects/day-08/check_day08.py cleanly."] },
  ],
  recapBullets: [
    { lead: ["csv module:"], body: ["Always pass newline='' when opening CSV files and let DictReader/DictWriter handle quoting."] },
    { lead: ["json module:"], body: ["Use json.dump(..., indent=2) to write readable records and json.load() to read them back."] },
    { lead: ["Defensive loading:"], body: ["Return [] if the store file does not exist or triggers JSONDecodeError."] },
  ],
};
