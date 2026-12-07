import * as fs from "node:fs";

function validateLine(line) {
  if (line.length < 1 || line.length > 180) {
    throw new Error("line must be 1-180 chars, got " + line.length);
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("line must be a single line");
  }
  if (line !== line.trim()) {
    throw new Error("line must not have leading or trailing whitespace");
  }
}

const line =
  "My last $100 buys a bus ticket home, because my mother's kitchen is the only restaurant that feeds me for free and never sends a bill.";

validateLine(line);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(outDir + "/entry.txt", line, "utf8");
