export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";

export const IMAGE_DIMENSIONS: Record<
  string,
  { width: number; height: number }
> = {
  "/images/hero-system-sketch.webp": { width: 960, height: 671 },
  "/images/ref-track-01-python-memory.webp": { width: 1014, height: 420 },
  "/images/ref-track-02-big-o.webp": { width: 1014, height: 420 },
  "/images/ref-track-03-replication.webp": { width: 1014, height: 420 },
  "/images/ref-track-04-ai-stack.webp": { width: 1014, height: 420 },
  "/images/ref-terminal-python-run.png": { width: 1398, height: 464 },
  "/images/git-workflow-diagram.svg": { width: 880, height: 384 },
  "/images/python-venv-isolation.svg": { width: 860, height: 404 },
  "/images/ref-variables-labels-not-boxes.png": { width: 1188, height: 374 },
  "/images/ref-unicode-sandwich.png": { width: 1417, height: 586 },
  "/images/python-int-vs-float.svg": { width: 880, height: 356 },
  "/images/ref-aliasing-identity-labels.png": { width: 1188, height: 364 },
  "/images/python-division-operators.svg": { width: 880, height: 330 },
  "/images/ref-float-range-precision-bits.png": { width: 1852, height: 896 },
  "/images/python-function-anatomy.svg": { width: 880, height: 330 },
  "/images/ref-docstring-help-terminal.png": { width: 960, height: 348 },
  "/images/python-return-vs-print.svg": { width: 880, height: 356 },
  "/images/python-scope-legb.svg": { width: 880, height: 390 },
  "/images/ref-enclosing-scope-closure.png": { width: 774, height: 354 },
  "/images/ref-python-typing-map.png": { width: 1407, height: 1059 },
  "/images/python-type-hints-pep8.svg": { width: 880, height: 350 },
};

export function assetUrl(path: string): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${BASE_PATH}${normalized}`;
}

export function getImageDimensions(path: string) {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return IMAGE_DIMENSIONS[normalized];
}
