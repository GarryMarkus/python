export const EDITORIAL_PLATES = {
  python: {
    src: "/images/plates/plate-python.png",
    alt: "Memory diagram comparing a Python tuple of object references with a flat array of floats",
  },
  dsa: {
    src: "/images/plates/plate-dsa.png",
    alt: "Balanced binary search tree starting at root node 50 branching down to leaf values",
  },
  systems: {
    src: "/images/plates/plate-systems.png",
    alt: "Magnified B-Tree index cross-section showing a branch node pointing to sorted leaf nodes",
  },
  ai: {
    src: "/images/plates/plate-ai.png",
    alt: "Transformer block architecture showing embedding, Q/K/V/O attention matrices, MLP, and output layer",
  },
};

const THEMED_LESSON_FILES = new Set([
  "dsa-duplicate-tradeoffs.svg",
  "dsa-flow-dict-wordcase.svg",
  "dsa-flow-list-counting.svg",
  "dsa-flow-parity-abbrev.svg",
  "dsa-flow-set-patterns.svg",
  "dsa-load-factor.svg",
  "dsa-log-n-halving.svg",
  "dsa-two-sum-trace.svg",
  "git-workflow-diagram.svg",
  "python-int-vs-float.svg",
  "python-return-vs-print.svg",
  "python-scope-legb.svg",
  "python-set-operations.svg",
  "python-type-hints-pep8.svg",
  "python-venv-isolation.svg",
  "ref-aliasing-identity-labels.png",
  "ref-array-memory-addresses.png",
  "ref-big-o-quadratic-vs-linear.png",
  "ref-division-pair.png",
  "ref-has-duplicate-nested.png",
  "ref-hash-table-cells.png",
  "ref-is-none-check.png",
  "ref-linear-search-step.png",
  "ref-listcomp-codes.png",
  "ref-mit-array-ops-table.png",
  "ref-mit-big-o-table.png",
  "ref-mit-hash-ops-table.png",
  "ref-operator-special-methods.png",
  "ref-pl-elif-flow.png",
  "ref-pl-file-handle.png",
  "ref-price-formatting.png",
  "ref-py4e-func-io.png",
  "ref-py4e-json-wire.png",
  "ref-py4e-list-vs-dict.png",
  "ref-py4e-slice-monty.png",
  "ref-py4e-while-break.png",
  "ref-py4e-while-continue.png",
  "ref-set-check-before-insert.png",
  "ref-terminal-python-run.png",
  "ref-try-except-else.png",
  "ref-tuple-unpacking.png",
  "ref-unicode-sandwich.png",
  "ref-variables-labels-not-boxes.png",
]);

export function getThemedLessonImage(src) {
  if (!src || !src.startsWith("/images/")) return src;
  const filename = src.slice("/images/".length);
  if (THEMED_LESSON_FILES.has(filename)) {
    return `/images/plates/lessons/${filename}`;
  }
  return src;
}
