export const TRACKS = [
  {
    id: "python",
    numLabel: "TRACK 01",
    roadmapTitle: "01 · Python Foundations",
    roadmapSub: "Terminal, Git, venv, loops, collections, errors",
    roadmapTag: "ACTIVE",
    tagline:
      "Master your daily developer workflow from scratch: terminal navigation, Git & GitHub, isolated virtual environments, data types, functions, control flow, collections, and error handling.",
    coverSrc: "/images/ref-track-01-python-memory.webp",
    coverAlt:
      "Memory layout comparing a Python tuple of object references with a flat array of floats",
    filterTabLabel: "01 Python",
    moduleTitle: "Python & Developer Foundations",
    milestones: [
      {
        stepCode: "NEXT UP",
        title: "Files, CSV, JSON & APIs",
        summary:
          "Read and write structured files cleanly with context managers, parse CSV/JSON payloads, and consume HTTP APIs safely.",
        topics: ["Files & with", "CSV / JSON", "requests", "CLI Tools"],
      },
    ],
  },
  {
    id: "dsa",
    numLabel: "TRACK 02",
    roadmapTitle: "02 · Data Structures & Algos",
    roadmapSub: "Complexity, 1D lists, dict lookup, sets, simulation · Core CS",
    roadmapTag: "ACTIVE",
    tagline:
      "Slow, habit-first problem solving: pair each Python topic with plain-English reasoning, O(1) vs O(n) checks, Codeforces 800 warm-ups, and core LeetCode Easy patterns.",
    coverSrc: "/images/ref-track-02-big-o.webp",
    coverAlt:
      "Coordinate graph comparing O(1), O(log n), and O(n) growth steps across input size",
    filterTabLabel: "02 DSA",
    moduleTitle: "Data Structures & Algorithms in Python",
    moduleMeta: "5 MODULES OPEN",
    milestones: [
      {
        stepCode: "NEXT UP",
        title: "Week 3: 2D Grids & Frequency Counting",
        summary:
          "Pick up the deferred Week 2 follow-ups: 2D grid distance, anagram frequency counting, grouping, and top-K buckets.",
        topics: ["2D Indexing", "Frequency Counting", "Anagram Grouping"],
      },
      {
        stepCode: "PHASE 02",
        title: "Two Pointers, Sliding Window & Stacks",
        summary:
          "Eliminate inner loops on sorted arrays and substrings, and manage LIFO/FIFO problems cleanly.",
        topics: ["Two Pointers", "Sliding Window", "Stacks & Queues"],
      },
      {
        stepCode: "PHASE 03",
        title: "Binary Search, Recursion, Trees & Heaps",
        summary:
          "Cut search spaces in half, trace call stacks visually, navigate BSTs, and extract min/max in O(log n).",
        topics: ["Binary Search", "Recursion", "BST & Heaps"],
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
