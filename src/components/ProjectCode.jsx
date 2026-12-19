import { readFileSync } from "node:fs";
import { join } from "node:path";
import { CodeBlock } from "@/components/CodeBlock";

export function ProjectCode({ file }) {
  const code = readFileSync(join(process.cwd(), "projects", file), "utf8");
  return (
    <CodeBlock
      title={`projects/${file}`}
      code={code.trimEnd()}
      style={{ margin: 0 }}
    />
  );
}
