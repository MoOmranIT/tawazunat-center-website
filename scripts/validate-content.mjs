import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

const FORBIDDEN = "مركز مستقل";
const roots = ["src", "public", "scripts"];
const hits = [];

function walk(dir) {
  for (const name of readdirSync(dir)) {
    if (name === "node_modules" || name === ".next") continue;
    const path = join(dir, name);
    const stat = statSync(path);
    if (stat.isDirectory()) walk(path);
    else if (/\.(ts|tsx|js|mjs|css|txt|json|md|svg|html)$/.test(name)) {
      if (path === join("scripts", "validate-content.mjs") || path === join("src", "lib", "forbidden.ts")) continue;
      const text = readFileSync(path, "utf8");
      if (text.includes(FORBIDDEN)) hits.push(path);
    }
  }
}

for (const root of roots) walk(root);

if (hits.length) {
  console.error(`Forbidden phrase «${FORBIDDEN}» found in:\n${hits.join("\n")}`);
  process.exit(1);
}

console.log("Content guardrail passed: forbidden phrase absent.");
