export const TRACKS = [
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
