export type TrackId = "python" | "dsa" | "systems" | "ai";

export type InlinePart =
  | string
  | { code: string }
  | { strong: string }
  | { strongCode: string };

export interface QuizQuestion {
  id: string;
  question: InlinePart[];
  explanation: string;
  options: {
    label: InlinePart[];
    correct: boolean;
  }[];
}

export interface ChecklistItem {
  id: string;
  label: InlinePart[];
}

export interface OutlineItem {
  href: string;
  sideLabel: string;
  pillLabel: string;
}

export interface CommandItem {
  href: string;
  tag: string;
  title: string;
}

export interface DayMeta {
  slug: string;
  dayNumber: number;
  dayCode: string;
  pillCode: string;
  track: TrackId;
  pageTitle: string;
  description: string;
  shortNavLabel: string;
  hubTitle: string;
  hubSummary: string;
  keywords: string[];
  latestTitle?: string;
  scopeKey: "day1" | "day2" | "day3" | "day4";
  metaChips: { label: string; tone?: "blue" }[];
  heroHeading: InlinePart[];
  heroLead: InlinePart[];
  dividerLabel: string;
  buildDividerLabel: string;
  outline: OutlineItem[];
  quizTitle: string;
  quizSectionNum: string;
  quizQuestions: QuizQuestion[];
  checklistIds: string[];
  checklistItems: ChecklistItem[];
  recapBullets: { lead: InlinePart[]; body: InlinePart[] }[];
  cmdPlaceholder: string;
  cmdItems: CommandItem[];
  pagerPrev: { href: string; dir: string; title: string } | null;
  pagerNext: { href: string; dir: string; title: string } | null;
}

export interface TrackMilestone {
  stepCode: string;
  title: string;
  summary: string;
  topics: string[];
}

export interface TrackMeta {
  id: TrackId;
  numLabel: string;
  roadmapTitle: string;
  roadmapSub: string;
  roadmapTag: string;
  tagline: string;
  coverSrc: string;
  coverAlt: string;
  filterTabLabel: string;
  moduleTitle: string;
  moduleMeta: string;
  defaultOpen?: boolean;
  muted?: boolean;
  plannedRow?: {
    title: string;
    sub: string;
  };
  milestones: TrackMilestone[];
}

export const GITHUB_REPO_URL =
  "https://github.com/GarryMarkus/python-and-AIML-learning";

export const TRACKS: TrackMeta[] = [
  {
    id: "python",
    numLabel: "TRACK 01",
    roadmapTitle: "01 · Python Foundations",
    roadmapSub: "Terminal, Git, venv, strings, functions, PEP 8 · 4 Days Live",
    roadmapTag: "LIVE",
    tagline:
      "Master your daily developer workflow from scratch: terminal navigation, Git & GitHub, isolated virtual environments, data types, clean functions, scope, type hints, and PEP 8.",
    coverSrc: "/images/ref-track-01-python-memory.webp",
    coverAlt:
      "Memory layout comparing a Python tuple of object references with a flat array of floats",
    filterTabLabel: "01 Python",
    moduleTitle: "Python & Developer Foundations",
    moduleMeta: "4 DAYS LIVE",
    defaultOpen: true,
    milestones: [
      {
        stepCode: "NEXT UP · DAY 05",
        title: "Conditionals, Loops & Collections",
        summary:
          "Branch logic with if/elif/else, iterate with for/while, and structure data using lists and dictionaries.",
        topics: ["Control Flow", "Lists", "Dicts", "Iteration"],
      },
    ],
  },
  {
    id: "dsa",
    numLabel: "TRACK 02",
    roadmapTitle: "02 · Data Structures & Algos",
    roadmapSub: "Big O, hash tables, trees, graphs · Core CS",
    roadmapTag: "NEXT",
    tagline:
      "Understand how memory layout, Big O scaling, and core data structures turn slow brute-force scripts into fast algorithms.",
    coverSrc: "/images/ref-track-02-big-o.webp",
    coverAlt:
      "Coordinate graph comparing O(1), O(log n), and O(n) growth steps across input size",
    filterTabLabel: "02 DSA",
    moduleTitle: "Data Structures & Algorithms in Python",
    moduleMeta: "COMING NEXT",
    muted: true,
    plannedRow: {
      title: "Arrays, Binary Search, Big O, Hash Tables, Trees & Graphs",
      sub: "Core data structures, time complexity tradeoffs, and algorithmic problem solving.",
    },
    milestones: [
      {
        stepCode: "PHASE 01",
        title: "Big O Notation & Ordered Arrays",
        summary:
          "Measure step count vs input growth, compare O(1), O(log N), and O(N), and trace binary search.",
        topics: ["Big O", "Arrays", "Binary Search"],
      },
      {
        stepCode: "PHASE 02",
        title: "Sorting, Hash Tables & Stacks/Queues",
        summary:
          "Replace quadratic loops with O(1) dictionary lookups, and use LIFO/FIFO structures cleanly.",
        topics: ["Hash Tables", "Sorting", "Stacks & Queues"],
      },
      {
        stepCode: "PHASE 03",
        title: "Recursion, Trees & Priority Heaps",
        summary:
          "Trace call stacks visually, navigate binary search trees, and extract min/max in logarithmic time.",
        topics: ["Recursion", "BST", "Heaps"],
      },
      {
        stepCode: "PHASE 04",
        title: "Graphs, BFS/DFS & Shortest Paths",
        summary:
          "Model networks with adjacency lists, traverse breadth-first and depth-first, and compute shortest paths.",
        topics: ["Graphs", "BFS & DFS", "Dijkstra"],
      },
    ],
  },
  {
    id: "systems",
    numLabel: "TRACK 03",
    roadmapTitle: "03 · SQL & Data Systems",
    roadmapSub: "B-trees, joins, replication · Backend Scale",
    roadmapTag: "QUEUED",
    tagline:
      "Learn why SQL queries stay fast at millions of rows and how distributed storage guarantees reliability and scale.",
    coverSrc: "/images/ref-track-03-replication.webp",
    coverAlt:
      "Leader-based database replication diagram with read-write SQL updates and read-only follower queries",
    filterTabLabel: "03 SQL & Systems",
    moduleTitle: "SQL Performance & Data-Intensive Systems",
    moduleMeta: "QUEUED",
    muted: true,
    plannedRow: {
      title: "B-Tree Indexes, Joins, Replication, Partitioning & Streams",
      sub: "Query tuning, index anatomy, and distributed storage architecture.",
    },
    milestones: [
      {
        stepCode: "PHASE 01",
        title: "B-Tree Index Anatomy & SARGable WHERE Clauses",
        summary:
          "See how balanced index trees eliminate full-table scans and how column order shapes composite indexes.",
        topics: ["B-Tree", "Index Scans", "Query Plans"],
      },
      {
        stepCode: "PHASE 02",
        title: "Joins, Sorting, Grouping & Execution Tuning",
        summary:
          "Compare nested-loop, hash, and merge joins so pagination and aggregations stay sub-second.",
        topics: ["Joins", "GROUP BY", "EXPLAIN"],
      },
      {
        stepCode: "PHASE 03",
        title: "Storage Engines, Replication & Partitioning",
        summary:
          "Inspect LSM-trees vs B-trees on disk, leader-follower replication lag, and horizontal sharding.",
        topics: ["LSM vs B-Tree", "Replication", "Sharding"],
      },
      {
        stepCode: "PHASE 04",
        title: "Transactions, Consistency & Event Streams",
        summary:
          "Avoid race conditions with isolation levels, consensus fundamentals, and append-only logs.",
        topics: ["ACID", "Consensus", "Streams"],
      },
    ],
  },
  {
    id: "ai",
    numLabel: "TRACK 04",
    roadmapTitle: "04 · AI Engineering",
    roadmapSub: "Prompting, evals, RAG, agents · Applied LLMs",
    roadmapTag: "QUEUED",
    tagline:
      "Move from calling an LLM API to building reliable, evaluated, production-grade retrieval and agent systems.",
    coverSrc: "/images/ref-track-04-ai-stack.webp",
    coverAlt:
      "Three layers of the AI engineering stack: application development, model development, and infrastructure",
    filterTabLabel: "04 AI Engineering",
    moduleTitle: "AI Engineering & Foundation Models",
    moduleMeta: "QUEUED",
    muted: true,
    plannedRow: {
      title: "Prompting, Evaluation, RAG, Agents, Fine-Tuning & Inference",
      sub: "Applied LLM engineering, system evaluation, and agent workflows.",
    },
    milestones: [
      {
        stepCode: "PHASE 01",
        title: "Foundation Models, Sampling & Prompt Engineering",
        summary:
          "Understand tokenization, temperature/top-p sampling, system prompts, and structured outputs.",
        topics: ["Tokens", "Sampling", "Prompting"],
      },
      {
        stepCode: "PHASE 02",
        title: "Evaluation Methodologies & Automated Benchmarks",
        summary:
          "Measure model reliability with perplexity, exact-match assertions, and AI-as-a-judge pipelines.",
        topics: ["Evals", "AI-as-Judge", "Benchmarks"],
      },
      {
        stepCode: "PHASE 03",
        title: "Retrieval-Augmented Generation (RAG) & Agents",
        summary:
          "Chunk and embed domain knowledge cleanly, tune hybrid search, and design safe tool-calling loops.",
        topics: ["Embeddings", "RAG", "Agents"],
      },
      {
        stepCode: "PHASE 04",
        title: "Fine-Tuning, Inference Optimization & Guardrails",
        summary:
          "Compare LoRA/QLoRA adaptation vs prompting, KV-cache batching, latency budgets, and safety filters.",
        topics: ["Fine-Tuning", "Inference", "Guardrails"],
      },
    ],
  },
];

export const DAYS: DayMeta[] = [
  {
    slug: "day-01-terminal-git-python-basics",
    dayNumber: 1,
    dayCode: "DAY 01",
    pillCode: "TRACK 01 · D01",
    track: "python",
    pageTitle: "Day 1: Terminal, Git, venv & Python Basics",
    description:
      "Beginner-friendly Day 1 study notes: Terminal, Git & GitHub, python -m venv .venv, print(), input(), variables, f-strings, string methods, and 2 starter projects.",
    shortNavLabel: "01 · Git, venv & Strings",
    hubTitle: "Terminal, Git, .venv & String Basics",
    hubSummary:
      "Git workflow, .gitignore, venv, print(), input(), f-strings, .strip/.title/.split",
    keywords: [
      "terminal",
      "powershell",
      "pwd",
      "cd",
      "mkdir",
      "git init",
      "git add",
      "git commit",
      "git push",
      "gitignore",
      "virtual environment",
      "venv",
      "print",
      "input",
      "variables",
      "f-string",
      "string methods",
      "strip",
      "lower",
      "title",
      "split",
      "bio formatter",
      "greeting",
    ],
    scopeKey: "day1",
    metaChips: [
      { label: "DAY 01 // FOUNDATIONS", tone: "blue" },
      { label: "BEGINNER" },
      { label: "4 DIAGRAMS · 2 SCRIPTS" },
    ],
    heroHeading: [
      "Terminal, Git, ",
      { code: "venv" },
      " & Python Basics",
    ],
    heroLead: [
      "Take it one topic at a time: learn to move around in the terminal, save your code with Git, isolate projects with ",
      { code: ".venv" },
      ", clean text with Python strings, and build 2 small CLI scripts. Each section below includes its own focused video, guide, and practice links right where you need them.",
    ],
    dividerLabel: "FOUNDATIONS · 01 TO 05",
    buildDividerLabel: "BUILD & CHECK · 06 TO 07",
    outline: [
      { href: "#terminal", sideLabel: "01 · Terminal Basics", pillLabel: "01 Terminal" },
      { href: "#git", sideLabel: "02 · Git & GitHub", pillLabel: "02 Git" },
      { href: "#venv", sideLabel: "03 · Virtual Envs", pillLabel: "03 venv" },
      { href: "#python-basics", sideLabel: "04 · print, Variables & f-strings", pillLabel: "04 Python" },
      { href: "#string-methods", sideLabel: "05 · String Methods", pillLabel: "05 Strings" },
      { href: "#projects", sideLabel: "06 · 2 CLI Scripts", pillLabel: "06 Scripts" },
      { href: "#practice", sideLabel: "07 · Quiz & Checklist", pillLabel: "07 Quiz" },
    ],
    quizTitle: "Quick Quiz & Day 1 Checklist",
    quizSectionNum: "07",
    quizQuestions: [
      {
        id: "d1-q1",
        question: [
          "1. What data type does ",
          { code: 'input("Age: ")' },
          " return if the user types ",
          { code: "20" },
          "?",
        ],
        explanation:
          "input() always returns a string (str), even when the user types digits.",
        options: [
          { label: ["Integer (", { code: "int" }, ")"], correct: false },
          { label: ["String (", { code: "str" }, ")"], correct: true },
          { label: ["List (", { code: "list" }, ")"], correct: false },
        ],
      },
      {
        id: "d1-q2",
        question: [
          "2. What does ",
          { code: '"  Ada   Lovelace  ".strip()' },
          " return?",
        ],
        explanation:
          ".strip() removes whitespace from the start and end only; inner spaces stay intact.",
        options: [
          { label: [{ code: '"Ada Lovelace"' }], correct: false },
          { label: [{ code: '"Ada   Lovelace"' }], correct: true },
          { label: [{ code: '"AdaLovelace"' }], correct: false },
        ],
      },
      {
        id: "d1-q3",
        question: [
          "3. Which command packs your changed files into the Staging Area before committing?",
        ],
        explanation:
          "git add stages your changes first, then git commit saves the snapshot.",
        options: [
          { label: [{ code: "git add ." }], correct: true },
          { label: [{ code: "git push" }], correct: false },
          { label: [{ code: "git init" }], correct: false },
        ],
      },
      {
        id: "d1-q4",
        question: [
          "4. Why do we put ",
          { code: ".venv/" },
          " inside ",
          { code: ".gitignore" },
          "?",
        ],
        explanation:
          ".gitignore stops Git from tracking heavy .venv/ folders or secret files.",
        options: [
          { label: ["To delete the virtual environment"], correct: false },
          {
            label: [
              "So Git doesn't upload thousands of local package files to GitHub",
            ],
            correct: true,
          },
          { label: ["To make Python run faster"], correct: false },
        ],
      },
      {
        id: "d1-q5",
        question: [
          "5. What does ",
          { code: '"python is fun".split()' },
          " return?",
        ],
        explanation: ".split() breaks a string into a list of words.",
        options: [
          { label: [{ code: '"pythonisfun"' }], correct: false },
          { label: [{ code: '"Python Is Fun"' }], correct: false },
          { label: [{ code: '["python", "is", "fun"]' }], correct: true },
        ],
      },
    ],
    checklistIds: ["d1-git", "d1-venv", "d1-cs50p", "d1-scripts", "d1-push"],
    checklistItems: [
      {
        id: "d1-git",
        label: [
          "Practice Git: ",
          { code: "init" },
          ", ",
          { code: "add" },
          ", ",
          { code: "commit" },
          ", ",
          { code: "push" },
          ", ",
          { code: ".gitignore" },
        ],
      },
      {
        id: "d1-venv",
        label: ["Create and activate ", { code: "python -m venv .venv" }],
      },
      {
        id: "d1-cs50p",
        label: ["Watch CS50P Lecture 0 & review string methods"],
      },
      {
        id: "d1-scripts",
        label: [
          "Build & run ",
          { code: "bio_formatter.py" },
          " and ",
          { code: "greeting_generator.py" },
        ],
      },
      {
        id: "d1-push",
        label: ["Review summary & push Day 1 scripts to GitHub"],
      },
    ],
    recapBullets: [
      {
        lead: [{ strong: "Terminal:" }],
        body: [
          "Use ",
          { code: "pwd" },
          ", ",
          { code: "ls" },
          "/",
          { code: "dir" },
          ", ",
          { code: "cd" },
          ", and ",
          { code: "mkdir" },
          " to confirm where you are before running scripts.",
        ],
      },
      {
        lead: [{ strong: "Git & GitHub:" }],
        body: [
          "Run ",
          { code: "git init" },
          " once, then repeat ",
          { code: "git add ." },
          " -> ",
          { code: 'git commit -m "..."' },
          " -> ",
          { code: "git push" },
          ".",
        ],
      },
      {
        lead: [{ strongCode: ".gitignore" }, { strong: ":" }],
        body: [
          "Add ",
          { code: ".venv/" },
          ", ",
          { code: "__pycache__/" },
          ", and ",
          { code: ".env" },
          " before staging so heavy or secret files stay local.",
        ],
      },
      {
        lead: [{ strong: "Virtual Environments:" }],
        body: [
          "Run ",
          { code: "python -m venv .venv" },
          " and activate it so every project has its own clean packages.",
        ],
      },
      {
        lead: [{ strong: "I/O & Strings:" }],
        body: [
          { code: "input()" },
          " always returns ",
          { code: "str" },
          "; chain ",
          { code: ".strip()" },
          ", ",
          { code: ".lower()" },
          ", ",
          { code: ".title()" },
          ", and ",
          { code: ".split()" },
          ", and format cleanly with f-strings.",
        ],
      },
    ],
    cmdPlaceholder: "Jump to section (git, venv, strip, scripts, quiz...)",
    cmdItems: [
      { href: "/", tag: "Hub", title: "Back to Study Hub" },
      { href: "#terminal", tag: "01 · Terminal", title: "Terminal Commands" },
      { href: "#git", tag: "02 · Git", title: "Git, GitHub & .gitignore" },
      { href: "#venv", tag: "03 · venv", title: "python -m venv .venv" },
      { href: "#python-basics", tag: "04 · Python", title: "print(), input(), f-strings" },
      { href: "#string-methods", tag: "05 · Strings", title: ".strip() .lower() .title() .split()" },
      { href: "#projects", tag: "06 · Labs", title: "2 CLI Scripts" },
      { href: "/days/day-02-numbers-arithmetic-rounding/", tag: "Next", title: "Day 02: Numbers & Math" },
    ],
    pagerPrev: null,
    pagerNext: {
      href: "/days/day-02-numbers-arithmetic-rounding/",
      dir: "Next ->",
      title: "Day 02: Numbers & Math",
    },
  },
  {
    slug: "day-02-numbers-arithmetic-rounding",
    dayNumber: 2,
    dayCode: "DAY 02",
    pillCode: "TRACK 01 · D02",
    track: "python",
    pageTitle: "Day 2: Numbers, Arithmetic, Casting & round()",
    description:
      "Day 2 study notes: int vs float, arithmetic operators (+, -, *, /, //, %, **), type casting (int(), float()), round() vs :.2f, and 2 calculator scripts.",
    shortNavLabel: "02 · Numbers & round()",
    hubTitle: "Numbers (int vs float), Arithmetic, Casting & round()",
    hubSummary:
      "+ - * / // % **, int(), float(), round() vs :.2f, 2 Calculator Scripts",
    keywords: [
      "int",
      "float",
      "numeric",
      "casting",
      "arithmetic",
      "operators",
      "true division",
      "floor division",
      "modulo",
      "remainder",
      "exponent",
      "power",
      "round",
      "banker",
      "currency",
      "calculator",
      "tip calculator",
      "split bill",
      "pemdas",
    ],
    scopeKey: "day2",
    metaChips: [
      { label: "DAY 02 // PYTHON CORE", tone: "blue" },
      { label: "BEGINNER" },
      { label: "3 DIAGRAMS · 2 SCRIPTS" },
    ],
    heroHeading: [
      "Numbers (",
      { code: "int" },
      " vs ",
      { code: "float" },
      "), Arithmetic, Casting & ",
      { code: "round()" },
    ],
    heroLead: [
      "Learn how Python treats whole numbers and decimals, why ",
      { code: "input()" },
      " text must be converted before doing math, how all 7 operators work, and how to build 2 real calculators. Each section includes focused video and doc links right below the concept.",
    ],
    dividerLabel: "CORE CONCEPTS · 01 TO 03",
    buildDividerLabel: "BUILD & CHECK · 04 TO 05",
    outline: [
      { href: "#types", sideLabel: "01 · int vs float & Casting", pillLabel: "01 Types" },
      { href: "#arithmetic", sideLabel: "02 · Arithmetic Operators", pillLabel: "02 Math" },
      { href: "#rounding", sideLabel: "03 · round() & :.2f", pillLabel: "03 Round" },
      { href: "#projects", sideLabel: "04 · 2 Calculators", pillLabel: "04 Scripts" },
      { href: "#practice", sideLabel: "05 · Quiz & Checklist", pillLabel: "05 Quiz" },
    ],
    quizTitle: "Quick Quiz & Day 2 Checklist",
    quizSectionNum: "05",
    quizQuestions: [
      {
        id: "d2-q1",
        question: [
          "1. What does ",
          { code: "12 / 3" },
          " evaluate to in Python 3?",
        ],
        explanation:
          "True division (/) always returns a float, even when numbers divide evenly.",
        options: [
          { label: [{ code: "4" }, " (an ", { code: "int" }, ")"], correct: false },
          { label: [{ code: "4.0" }, " (a ", { code: "float" }, ")"], correct: true },
          { label: [{ code: '"4.0"' }, " (a ", { code: "str" }, ")"], correct: false },
        ],
      },
      {
        id: "d2-q2",
        question: [
          "2. What are ",
          { code: "19 // 4" },
          " and ",
          { code: "19 % 4" },
          "?",
        ],
        explanation:
          "19 // 4 is floor division (4), and 19 % 4 is the remainder (3).",
        options: [
          { label: [{ code: "4" }, " and ", { code: "3" }], correct: true },
          { label: [{ code: "4.75" }, " and ", { code: "3" }], correct: false },
          { label: [{ code: "3" }, " and ", { code: "4" }], correct: false },
        ],
      },
      {
        id: "d2-q3",
        question: ["3. What does ", { code: "int(7.95)" }, " return?"],
        explanation: "int() truncates toward zero without rounding.",
        options: [
          { label: [{ code: "8" }], correct: false },
          { label: [{ code: "7" }], correct: true },
          { label: [{ code: "7.9" }], correct: false },
        ],
      },
      {
        id: "d2-q4",
        question: ["4. Which expression computes 3 squared in Python?"],
        explanation:
          "** is Python's exponentiation operator; 3 ** 2 equals 9.",
        options: [
          { label: [{ code: "3 ^ 2" }], correct: false },
          { label: [{ code: "3 ** 2" }], correct: true },
          { label: [{ code: "3 // 2" }], correct: false },
        ],
      },
      {
        id: "d2-q5",
        question: [
          "5. How do you display ",
          { code: "12.5" },
          " as ",
          { code: "$12.50" },
          " using an f-string?",
        ],
        explanation:
          "f'{12.5:.2f}' forces 2 decimal digits for currency output.",
        options: [
          { label: [{ code: 'f"${round(12.5, 2)}"' }], correct: false },
          { label: [{ code: 'f"${12.5:.2f}"' }], correct: true },
          { label: [{ code: 'f"${int(12.5)}"' }], correct: false },
        ],
      },
    ],
    checklistIds: ["d2-types", "d2-ops", "d2-round", "d2-scripts", "d2-commit"],
    checklistItems: [
      {
        id: "d2-types",
        label: [
          "Study ",
          { code: "int" },
          " vs ",
          { code: "float" },
          " and casting (",
          { code: "int()" },
          ", ",
          { code: "float()" },
          ")",
        ],
      },
      {
        id: "d2-ops",
        label: ["Practice ", { code: "+ - * / // % **" }],
      },
      {
        id: "d2-round",
        label: [
          "Test ",
          { code: "round()" },
          " and ",
          { code: ":.2f" },
          " formatting",
        ],
      },
      {
        id: "d2-scripts",
        label: [
          "Build & run ",
          { code: "calculator.py" },
          " and ",
          { code: "split_tip_calculator.py" },
        ],
      },
      {
        id: "d2-commit",
        label: ["Review summary & commit Day 2 scripts cleanly to GitHub"],
      },
    ],
    recapBullets: [
      {
        lead: [{ strongCode: "int" }, { strong: " vs " }, { strongCode: "float" }, { strong: ":" }],
        body: [
          "Whole numbers (",
          { code: "42" },
          ") vs decimal numbers (",
          { code: "3.14" },
          ").",
        ],
      },
      {
        lead: [{ strong: "Type Casting:" }],
        body: [
          "Wrap ",
          { code: "input()" },
          " in ",
          { code: "int(...)" },
          " or ",
          { code: "float(...)" },
          " before doing math, since ",
          { code: "input()" },
          " returns text.",
        ],
      },
      {
        lead: [{ strong: "Operators:" }],
        body: [
          { code: "+" },
          ", ",
          { code: "-" },
          ", ",
          { code: "*" },
          ", ",
          { code: "/" },
          " (always returns ",
          { code: "float" },
          "), ",
          { code: "//" },
          " (whole quotient), ",
          { code: "%" },
          " (remainder), and ",
          { code: "**" },
          " (power).",
        ],
      },
      {
        lead: [{ strongCode: "round()" }, { strong: " vs " }, { strongCode: ":.2f" }, { strong: ":" }],
        body: [
          "Use ",
          { code: "round(val, 2)" },
          " for math rounding (banker's round-to-even on ",
          { code: ".5" },
          ") and ",
          { code: 'f"${val:.2f}"' },
          " to always print 2 decimal digits.",
        ],
      },
    ],
    cmdPlaceholder: "Jump to section (types, modulo, round, calculator, quiz...)",
    cmdItems: [
      { href: "/", tag: "Hub", title: "Back to Study Hub" },
      { href: "#types", tag: "01 · Types", title: "int vs float & Casting" },
      { href: "#arithmetic", tag: "02 · Math", title: "Arithmetic (+ - * / // % **)" },
      { href: "#rounding", tag: "03 · Format", title: "round() & :.2f" },
      { href: "#projects", tag: "04 · Labs", title: "2 Calculator Scripts" },
      { href: "#practice", tag: "05 · Check", title: "Quiz & Checklist" },
      { href: "/days/day-01-terminal-git-python-basics/", tag: "Previous", title: "Day 01: Git & Strings" },
    ],
    pagerPrev: {
      href: "/days/day-01-terminal-git-python-basics/",
      dir: "<- Previous",
      title: "Day 01: Git, venv & Strings",
    },
    pagerNext: {
      href: "/days/day-03-functions-return-defaults/",
      dir: "Next ->",
      title: "Day 03: Functions & return",
    },
  },
  {
    slug: "day-03-functions-return-defaults",
    dayNumber: 3,
    dayCode: "DAY 03",
    pillCode: "TRACK 01 · D03",
    track: "python",
    pageTitle: "Day 3: Functions (def), Parameters, return & Defaults",
    description:
      "Day 3 study notes: Custom functions with def, parameters vs arguments, return values vs print() side effects, default arguments, and 2 modular Python scripts.",
    shortNavLabel: "03 · Functions & return",
    hubTitle: "Custom Functions (def), return vs print & Defaults",
    hubSummary:
      "def, parameters vs arguments, return vs side effects, default args, 2 Modular Scripts",
    keywords: [
      "function",
      "def",
      "parameter",
      "argument",
      "docstring",
      "return",
      "print",
      "side effect",
      "none",
      "default argument",
      "mutable default",
      "converter",
      "geometry",
      "main",
    ],
    scopeKey: "day3",
    metaChips: [
      { label: "DAY 03 // PYTHON CORE", tone: "blue" },
      { label: "BEGINNER" },
      { label: "2 DIAGRAMS · 2 SCRIPTS" },
    ],
    heroHeading: [
      "Custom Functions (",
      { code: "def" },
      "), Parameters, ",
      { code: "return" },
      " & Default Arguments",
    ],
    heroLead: [
      "Stop repeating the same lines of code over and over. Learn how to bundle reusable logic into clean ",
      { code: "def" },
      " functions, understand why ",
      { code: "return" },
      " beats ",
      { code: "print()" },
      " inside helpers, use default arguments safely, and build 2 modular scripts.",
    ],
    dividerLabel: "CORE CONCEPTS · 01 TO 03",
    buildDividerLabel: "BUILD & CHECK · 04 TO 05",
    outline: [
      { href: "#functions", sideLabel: "01 · def & Parameters", pillLabel: "01 def" },
      { href: "#return-vs-print", sideLabel: "02 · return vs print()", pillLabel: "02 Return" },
      { href: "#defaults", sideLabel: "03 · Default Arguments", pillLabel: "03 Defaults" },
      { href: "#projects", sideLabel: "04 · 2 Modular Scripts", pillLabel: "04 Scripts" },
      { href: "#practice", sideLabel: "05 · Quiz & Checklist", pillLabel: "05 Quiz" },
    ],
    quizTitle: "Quick Quiz & Day 3 Checklist",
    quizSectionNum: "05",
    quizQuestions: [
      {
        id: "d3-q1",
        question: [
          "1. If a function uses ",
          { code: "print(a + b)" },
          " without ",
          { code: "return" },
          ", what does ",
          { code: "x = add(2, 3)" },
          " store in ",
          { code: "x" },
          "?",
        ],
        explanation:
          "A function without a return statement returns None by default.",
        options: [
          { label: [{ code: "5" }], correct: false },
          { label: [{ code: "None" }], correct: true },
          { label: [{ code: '"5"' }], correct: false },
        ],
      },
      {
        id: "d3-q2",
        question: ["2. Which function signature is valid in Python?"],
        explanation:
          "Parameters with default values must come after parameters without defaults.",
        options: [
          { label: [{ code: "def calc(rate=1.5, price):" }], correct: false },
          { label: [{ code: "def calc(price, rate=1.5):" }], correct: true },
          { label: [{ code: "function calc(price, rate=1.5):" }], correct: false },
        ],
      },
      {
        id: "d3-q3",
        question: [
          "3. Given ",
          { code: "def area(w, h=1.0): return w * h" },
          ", what does ",
          { code: "area(4)" },
          " return?",
        ],
        explanation:
          "Calling area(4) uses the default height=1.0, giving 4 * 1.0 = 4.0.",
        options: [
          { label: [{ code: "TypeError" }], correct: false },
          { label: [{ code: "4.0" }], correct: true },
          { label: [{ code: "5.0" }], correct: false },
        ],
      },
      {
        id: "d3-q4",
        question: [
          "4. Why should you avoid ",
          { code: "def add_item(x, items=[]):" },
          "?",
        ],
        explanation:
          "Default values are evaluated once at def time, so a default [] list is shared across calls. Use None instead.",
        options: [
          { label: ["Python does not allow lists inside functions"], correct: false },
          {
            label: [
              "The same default list is shared and keeps growing across function calls",
            ],
            correct: true,
          },
          { label: ["It converts the list into a tuple"], correct: false },
        ],
      },
      {
        id: "d3-q5",
        question: [
          "5. Where does Python store a function's triple-quoted docstring?",
        ],
        explanation:
          "Triple-quoted docstrings placed right inside def are stored on fn.__doc__ and shown by help(fn).",
        options: [
          { label: [{ code: "fn.__doc__" }], correct: true },
          { label: [{ code: "fn.__return__" }], correct: false },
          { label: [{ code: "fn.__print__" }], correct: false },
        ],
      },
    ],
    checklistIds: ["d3-def", "d3-return", "d3-defaults", "d3-scripts", "d3-venv-git"],
    checklistItems: [
      {
        id: "d3-def",
        label: [
          "Write custom functions with ",
          { code: "def" },
          ", parameters, and docstrings",
        ],
      },
      {
        id: "d3-return",
        label: [
          "Practice returning values with ",
          { code: "return" },
          " instead of ",
          { code: "print()" },
          " inside helpers",
        ],
      },
      {
        id: "d3-defaults",
        label: [
          "Use default arguments safely (and avoid mutable ",
          { code: "[]" },
          " defaults)",
        ],
      },
      {
        id: "d3-scripts",
        label: [
          "Build & run ",
          { code: "unit_currency_converter.py" },
          " and ",
          { code: "geometry_helper.py" },
        ],
      },
      {
        id: "d3-venv-git",
        label: [
          "Verify active ",
          { code: ".venv" },
          " and push Day 3 scripts & notes to GitHub",
        ],
      },
    ],
    recapBullets: [
      {
        lead: [{ strongCode: "def" }, { strong: " & Parameters:" }],
        body: [
          "Bundle reusable logic under a clear function name; document it with a ",
          { code: '"""docstring"""' },
          ".",
        ],
      },
      {
        lead: [{ strongCode: "return" }, { strong: " vs " }, { strongCode: "print()" }, { strong: ":" }],
        body: [
          { code: "print()" },
          " displays text and returns ",
          { code: "None" },
          "; ",
          { code: "return" },
          " hands a usable value back to the caller.",
        ],
      },
      {
        lead: [{ strong: "Default Arguments:" }],
        body: [
          "Place optional defaults (like ",
          { code: "rate=83.5" },
          ") after required parameters, and never use mutable lists/dicts as defaults.",
        ],
      },
      {
        lead: [{ strong: "Modular Layout + Live Check:" }],
        body: [
          "Keep helpers pure (",
          { code: "return" },
          ") and handle ",
          { code: "input()" },
          "/",
          { code: "print()" },
          " inside ",
          { code: "main()" },
          "; verify ",
          { code: ".venv" },
          " is active and push to ",
          { code: "origin main" },
          ".",
        ],
      },
    ],
    cmdPlaceholder:
      "Jump to section (def, return, defaults, converter, geometry, quiz...)",
    cmdItems: [
      { href: "/", tag: "Hub", title: "Back to Study Hub" },
      { href: "#functions", tag: "01 · Functions", title: "def & Parameters" },
      { href: "#return-vs-print", tag: "02 · Return", title: "return vs print()" },
      { href: "#defaults", tag: "03 · Defaults", title: "Default Arguments" },
      { href: "#projects", tag: "04 · Labs", title: "Converter & Geometry Scripts" },
      { href: "#practice", tag: "05 · Check", title: "Quiz & Checklist" },
      { href: "/days/day-02-numbers-arithmetic-rounding/", tag: "Previous", title: "Day 02: Numbers & Math" },
    ],
    pagerPrev: {
      href: "/days/day-02-numbers-arithmetic-rounding/",
      dir: "<- Previous",
      title: "Day 02: Numbers & round()",
    },
    pagerNext: {
      href: "/days/day-04-scope-docstrings-typing-pep8/",
      dir: "Next ->",
      title: "Day 04: Scope, Hints & PEP 8",
    },
  },
  {
    slug: "day-04-scope-docstrings-typing-pep8",
    dayNumber: 4,
    dayCode: "DAY 04",
    pillCode: "TRACK 01 · D04",
    track: "python",
    pageTitle: "Day 4: Scope, Docstrings, Type Hints & PEP 8",
    description:
      "Day 4 study notes: Local vs global scope (LEGB), PEP 257 docstrings, basic type hints (str, int, float), PEP 8 formatting, and refactored modular scripts.",
    shortNavLabel: "04 · Scope, Hints & PEP 8",
    hubTitle: "Scope (LEGB), Docstrings, Type Hints & PEP 8",
    hubSummary:
      "Local/global isolation, PEP 257 docstrings, str/int/float hints, PEP 8 refactored scripts",
    keywords: [
      "scope",
      "local",
      "global",
      "enclosing",
      "builtin",
      "legb",
      "unboundlocalerror",
      "closure",
      "docstring",
      "pep 257",
      "type hints",
      "typing",
      "pep 484",
      "pep 8",
      "formatting",
      "refactor",
    ],
    latestTitle: "Scope, Docstrings, Type Hints & PEP 8",
    scopeKey: "day4",
    metaChips: [
      { label: "DAY 04 // CLEAN PYTHON", tone: "blue" },
      { label: "BEGINNER" },
      { label: "2 DIAGRAMS · 2 REFACTORS" },
    ],
    heroHeading: ["Local vs Global Scope, Docstrings, Basic Type Hints & PEP 8"],
    heroLead: [
      "Working code is step one—clean, predictable code is what turns small scripts into maintainable software. Learn how Python resolves variable scope, document intent with PEP 257 docstrings, add ",
      { code: "str" },
      "/",
      { code: "int" },
      "/",
      { code: "float" },
      " type hints, format everything to PEP 8, and refactor your Day 3 scripts cleanly.",
    ],
    dividerLabel: "CORE CONCEPTS · 01 TO 03",
    buildDividerLabel: "HANDS-ON REFACTORING LABS · 04",
    outline: [
      { href: "#scope", sideLabel: "01 · Local vs Global Scope", pillLabel: "01 Scope" },
      { href: "#docstrings", sideLabel: "02 · Docstrings & Type Hints", pillLabel: "02 Docs & Types" },
      { href: "#pep8", sideLabel: "03 · PEP 8 Formatting", pillLabel: "03 PEP 8" },
      { href: "#projects", sideLabel: "04 · Refactored Scripts", pillLabel: "04 Refactor" },
      { href: "#practice", sideLabel: "05 · Quiz & Checklist", pillLabel: "05 Quiz" },
    ],
    quizTitle: "Quick Quiz & Day 4 Checklist",
    quizSectionNum: "05",
    quizQuestions: [
      {
        id: "d4-q1",
        question: [
          "1. In what order does Python search for a variable name inside a function?",
        ],
        explanation:
          "Python checks Local scope first, then Enclosing functions, then module Global scope, and finally Built-in names (LEGB).",
        options: [
          { label: ["Global -> Built-in -> Local -> Enclosing"], correct: false },
          { label: ["Local -> Enclosing -> Global -> Built-in (LEGB)"], correct: true },
          { label: ["Built-in -> Local -> Global -> Enclosing"], correct: false },
        ],
      },
      {
        id: "d4-q2",
        question: [
          "2. Suppose ",
          { code: "count = 0" },
          " is global. A function runs ",
          { code: "print(count)" },
          " and then ",
          { code: "count = 1" },
          " on the next line. What happens?",
        ],
        explanation:
          "Assigning count = count + 1 inside a function makes count local across the entire function body, so reading count first raises UnboundLocalError.",
        options: [
          {
            label: ["It prints ", { code: "0" }, " cleanly, then updates local ", { code: "count" }],
            correct: false,
          },
          { label: ["It raises ", { code: "UnboundLocalError" }], correct: true },
          { label: ["It mutates global ", { code: "count" }, " to ", { code: "1" }, " automatically"], correct: false },
        ],
      },
      {
        id: "d4-q3",
        question: [
          "3. If you write ",
          { code: "def f(n: int) -> int: return n" },
          ", what happens at runtime if you call ",
          { code: 'f("hi")' },
          "?",
        ],
        explanation:
          "Type hints are optional annotations for IDEs and static checkers like mypy—Python does not block runtime calls with mismatched types.",
        options: [
          {
            label: [
              "Python immediately raises a ",
              { code: "TypeError" },
              " because of ",
              { code: "n: int" },
            ],
            correct: false,
          },
          {
            label: [
              "Python returns ",
              { code: '"hi"' },
              " at runtime; only a static checker/IDE warns you",
            ],
            correct: true,
          },
          {
            label: ["Python converts ", { code: '"hi"' }, " into an integer automatically"],
            correct: false,
          },
        ],
      },
      {
        id: "d4-q4",
        question: ["4. Which typed default parameter follows exact PEP 8 spacing?"],
        explanation:
          "PEP 8 specifies: no space before :, one space after :, and spaces around = ONLY when a parameter also has a type annotation.",
        options: [
          { label: [{ code: "def tax(rate : float=0.18) -> float:" }], correct: false },
          { label: [{ code: "def tax(rate: float = 0.18) -> float:" }], correct: true },
          { label: [{ code: "def tax(rate:float=0.18)->float:" }], correct: false },
        ],
      },
      {
        id: "d4-q5",
        question: ["5. Which docstring follows PEP 257 best practices?"],
        explanation:
          "PEP 257 recommends triple double quotes and an imperative phrase like Return the area...",
        options: [
          { label: [{ code: '"""Return the circle area rounded to 2 decimals."""' }], correct: true },
          { label: [{ code: "'''This function is used for calculating circle area'''" }], correct: false },
          { label: [{ code: "# Return circle area" }], correct: false },
        ],
      },
    ],
    checklistIds: ["d4-scope", "d4-docstrings", "d4-hints", "d4-pep8", "d4-refactor"],
    checklistItems: [
      {
        id: "d4-scope",
        label: [
          "Practice local vs global scope (LEGB) and remove unnecessary globals",
        ],
      },
      {
        id: "d4-docstrings",
        label: [
          "Write PEP 257 triple-double-quoted docstrings on every function and module",
        ],
      },
      {
        id: "d4-hints",
        label: [
          "Annotate signatures with basic type hints (",
          { code: "str" },
          ", ",
          { code: "int" },
          ", ",
          { code: "float" },
          ", ",
          { code: "-> None" },
          ")",
        ],
      },
      {
        id: "d4-pep8",
        label: [
          "Check PEP 8 spacing, 4-space indentation, 2 blank lines, and max 79-char lines",
        ],
      },
      {
        id: "d4-refactor",
        label: [
          "Refactor Converter & Geometry scripts with ",
          { code: "main()" },
          " isolation and commit cleanly",
        ],
      },
    ],
    recapBullets: [
      {
        lead: [{ strong: "Scope (LEGB):" }],
        body: [
          "Keep state local inside functions and put read-only defaults in ",
          { code: "UPPER_CASE" },
          " globals; pass parameters in and ",
          { code: "return" },
          " results out.",
        ],
      },
      {
        lead: [{ strong: "Docstrings (PEP 257):" }],
        body: [
          "Use ",
          { code: '"""Imperative one-line summary."""' },
          " on every public module and function.",
        ],
      },
      {
        lead: [{ strong: "Type Hints:" }],
        body: [
          "Write ",
          { code: "def fn(x: float = 1.0) -> float:" },
          " for IDE/static safety—remember Python doesn't enforce them at runtime.",
        ],
      },
      {
        lead: [{ strong: "PEP 8 Formatting:" }],
        body: [
          "4 spaces, ",
          { code: "<= 79" },
          " chars (72 for docstrings), 2 blank lines between top-level functions, spaces around ",
          { code: "=" },
          " when a type hint is present.",
        ],
      },
    ],
    cmdPlaceholder:
      "Jump to section (scope, legb, docstrings, hints, pep8, refactor, quiz...)",
    cmdItems: [
      { href: "/", tag: "Hub", title: "Back to Study Hub" },
      { href: "#scope", tag: "01 · Scope", title: "Local vs Global Scope (LEGB)" },
      { href: "#docstrings", tag: "02 · Docs", title: "PEP 257 Docstrings & Type Hints" },
      { href: "#pep8", tag: "03 · Style", title: "PEP 8 Formatting Rules" },
      { href: "#projects", tag: "04 · Labs", title: "Refactored Converter & Geometry" },
      { href: "#practice", tag: "05 · Check", title: "Quiz & Checklist" },
      { href: "/days/day-03-functions-return-defaults/", tag: "Previous", title: "Day 03: Functions & return" },
    ],
    pagerPrev: {
      href: "/days/day-03-functions-return-defaults/",
      dir: "<- Previous",
      title: "Day 03: Functions & return",
    },
    pagerNext: null,
  },
];

export const LATEST_DAY = DAYS[DAYS.length - 1];

export const SCOPE_CHECKLISTS: Record<DayMeta["scopeKey"], string[]> = {
  day1: DAYS[0].checklistIds,
  day2: DAYS[1].checklistIds,
  day3: DAYS[2].checklistIds,
  day4: DAYS[3].checklistIds,
};

export const HUB_CMD_ITEMS: CommandItem[] = [
  {
    href: "/tracks/python/",
    tag: "Track 01 · Roadmap",
    title: "Python & Developer Foundations (4 Days Live)",
  },
  {
    href: "/tracks/dsa/",
    tag: "Track 02 · Roadmap",
    title: "Data Structures & Algorithms in Python",
  },
  {
    href: "/tracks/systems/",
    tag: "Track 03 · Roadmap",
    title: "SQL Performance & Data-Intensive Systems",
  },
  {
    href: "/tracks/ai/",
    tag: "Track 04 · Roadmap",
    title: "AI Engineering & Foundation Models",
  },
  {
    href: "/days/day-04-scope-docstrings-typing-pep8/",
    tag: "Track 01 · Day 04",
    title: "Scope (LEGB), Docstrings, Type Hints & PEP 8",
  },
  {
    href: "/days/day-03-functions-return-defaults/",
    tag: "Track 01 · Day 03",
    title: "Custom Functions (def), return & Default Arguments",
  },
  {
    href: "/days/day-02-numbers-arithmetic-rounding/",
    tag: "Track 01 · Day 02",
    title: "Numbers, Arithmetic & round()",
  },
  {
    href: "/days/day-02-numbers-arithmetic-rounding/#arithmetic",
    tag: "Day 02 · Math",
    title: "Operators (+ - * / // % **)",
  },
  {
    href: "/days/day-02-numbers-arithmetic-rounding/#projects",
    tag: "Day 02 · Labs",
    title: "Calculator & Split Tip Scripts",
  },
  {
    href: "/days/day-01-terminal-git-python-basics/",
    tag: "Track 01 · Day 01",
    title: "Terminal, Git, venv & Strings",
  },
  {
    href: "/days/day-01-terminal-git-python-basics/#git",
    tag: "Day 01 · Git",
    title: "Git Flow & .gitignore",
  },
  {
    href: "/days/day-01-terminal-git-python-basics/#projects",
    tag: "Day 01 · Labs",
    title: "Bio Formatter & Greeting CLI",
  },
];

export function getDayBySlug(slug: string): DayMeta | undefined {
  return DAYS.find((d) => d.slug === slug);
}

export function getTrackById(id: string): TrackMeta | undefined {
  return TRACKS.find((t) => t.id === id);
}
