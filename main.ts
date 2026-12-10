import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "I ran rm -rf in what I thought was the test folder, watched the terminal go quiet, and realized the silence was the sound of ten years of customer photos deleting themselves.";

// The gate allows 1 to 200 characters in exactly one sentence; refuse otherwise.
if (entry.length < 1 || entry.length > 200) {
  throw new Error(`Entry is ${entry.length} characters, outside the 1-200 gate.`);
}
if (entry.split(".").filter((part) => part.trim().length > 0).length !== 1) {
  throw new Error("Entry must be exactly one sentence.");
}

const outPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(outPath.slice(0, outPath.lastIndexOf("/")), { recursive: true });
writeFileSync(outPath, entry, "utf8");
console.log(`Wrote ${entry.length} characters to ${outPath}`);
