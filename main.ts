import { readFileSync, writeFileSync, readdirSync } from "node:fs";

const inputDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

for (const name of readdirSync(inputDir)) {
  if (!name.endsWith(".in")) continue;
  const text = readFileSync(inputDir + "/" + name, "latin1");
  const lines = text.split("\n");
  lines.pop();
  const lastSeen = new Map<string, true>();
  for (const line of lines) {
    if (lastSeen.has(line)) lastSeen.delete(line);
    lastSeen.set(line, true);
  }
  const kept = Array.from(lastSeen.keys());
  writeFileSync(outputDir + "/" + name.replace(/\.in$/, ".out"), kept.join("\n") + "\n", "latin1");
}
