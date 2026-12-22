export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";

export const IMAGE_DIMENSIONS = {
  "/images/ref-count-zero-test.png": { width: 888, height: 240 },
  "/images/ref-function-cases.png": { width: 670, height: 340 },
  "/images/python-split-cents.svg": { width: 865, height: 326 },
  "/images/ref-track-01-python-memory.webp": { width: 1014, height: 420 },
  "/images/ref-track-02-big-o.webp": { width: 1014, height: 420 },
  "/images/ref-track-03-replication.webp": { width: 1014, height: 420 },
  "/images/ref-track-04-ai-stack.webp": { width: 1014, height: 420 },
  "/images/ref-terminal-python-run.png": { width: 1398, height: 464 },
  "/images/git-workflow-diagram.svg": { width: 840, height: 294 },
  "/images/python-venv-isolation.svg": { width: 840, height: 300 },
  "/images/ref-variables-labels-not-boxes.png": { width: 1188, height: 374 },
  "/images/ref-unicode-sandwich.png": { width: 1417, height: 586 },
  "/images/python-int-vs-float.svg": { width: 800, height: 235 },
  "/images/ref-aliasing-identity-labels.png": { width: 1188, height: 364 },
  "/images/ref-division-pair.png": { width: 1038, height: 534 },
  "/images/ref-operator-special-methods.png": { width: 1161, height: 681 },
  "/images/ref-price-formatting.png": { width: 1305, height: 500 },
  "/images/ref-factorial-definition.png": { width: 1160, height: 228 },
  "/images/ref-docstring-help-terminal.png": { width: 960, height: 348 },
  "/images/ref-function-alias-call.png": { width: 1127, height: 336 },
  "/images/python-return-vs-print.svg": { width: 800, height: 255 },
  "/images/ref-local-scope-error.png": { width: 1485, height: 660 },
  "/images/ref-enclosing-scope-closure.png": { width: 774, height: 354 },
  "/images/ref-type-check-report.png": { width: 1410, height: 255 },
  "/images/ref-typed-default.png": { width: 1505, height: 410 },
  "/images/ref-parse-float-valueerror.png": { width: 888, height: 256 },
  "/images/ref-casefold-unicode.png": { width: 642, height: 453 },
  "/images/ref-keyword-only-signature.png": { width: 975, height: 306 },
  "/images/ref-divmod-unpacking.png": { width: 660, height: 273 },
  "/images/ref-if-elif-branching.png": { width: 801, height: 276 },
  "/images/ref-is-none-check.png": { width: 615, height: 159 },
  "/images/python-leap-year-tree.svg": { width: 840, height: 330 },
  "/images/ref-while-binary-search.png": { width: 861, height: 540 },
  "/images/python-while-loop-flow.svg": { width: 840, height: 320 },
  "/images/python-slice-ruler.svg": { width: 840, height: 270 },
  "/images/ref-slice-step-bicycle.png": { width: 429, height: 240 },
  "/images/ref-big-o-quadratic-vs-linear.png": { width: 1152, height: 732 },
  "/images/ref-has-duplicate-nested.png": { width: 966, height: 354 },
  "/images/ref-listcomp-codes.png": { width: 705, height: 180 },
  "/images/ref-hash-chaining-bucket.png": { width: 1140, height: 540 },
  "/images/ref-hash-chaining-lookup.png": { width: 1140, height: 555 },
  "/images/ref-hashable-tuple-vs-list.png": { width: 699, height: 354 },
  "/images/python-group-anagrams-key.svg": { width: 840, height: 300 },
  "/images/python-set-operations.svg": { width: 840, height: 230 },
  "/images/ref-tuple-unpacking.png": { width: 600, height: 90 },
  "/images/ref-try-except-else.png": { width: 351, height: 210 },
  "/images/ref-counter-most-common.png": { width: 786, height: 273 },
  "/images/python-frequency-buckets.svg": { width: 840, height: 310 },
  "/images/ref-array-memory-addresses.png": { width: 1155, height: 330 },
  "/images/ref-linear-search-step.png": { width: 1155, height: 335 },
  "/images/ref-set-check-before-insert.png": { width: 1155, height: 300 },
  "/images/ref-hash-table-cells.png": { width: 1155, height: 168 },
  "/images/dsa-complexity-bars.svg": { width: 840, height: 250 },
  "/images/dsa-array-shift.svg": { width: 840, height: 260 },
  "/images/dsa-two-sum-trace.svg": { width: 840, height: 250 },
  "/images/dsa-duplicate-tradeoffs.svg": { width: 840, height: 246 },
  "/images/dsa-structure-picker.svg": { width: 840, height: 250 },
};

export function assetUrl(path) {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${BASE_PATH}${normalized}`;
}

export function getImageDimensions(path) {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return IMAGE_DIMENSIONS[normalized];
}
