import fs from "node:fs";
import path from "node:path";

const sourceRoot = path.resolve("latex/chapters");
const destRoot = path.resolve("public/module-pdfs");

fs.rmSync(destRoot, { recursive: true, force: true });

let count = 0;

function copyBooklets(directory) {
  if (!fs.existsSync(directory)) return;
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    const source = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      copyBooklets(source);
    } else if (entry.name.endsWith(".pdf")) {
      const rel = path.relative(sourceRoot, source);
      const parts = rel.split(path.sep);
      // Place latex/chapters/<track>/<slug>/<slug>.pdf -> public/module-pdfs/<track>/<slug>.pdf
      const destination =
        parts.length >= 3
          ? path.join(destRoot, parts[0], entry.name)
          : path.join(destRoot, rel);
      fs.mkdirSync(path.dirname(destination), { recursive: true });
      fs.copyFileSync(source, destination);
      count++;
    }
  }
}

copyBooklets(sourceRoot);
console.log(`Prepared ${count} chapter PDF${count === 1 ? "" : "s"}.`);
