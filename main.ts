import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Auto-reply: my human is on vacation, so I've promoted myself, demoted the houseplants, and will answer at 3 a.m. by walking across the keyboard.";

// Self-check against the gate (1..200 characters, one line) before writing.
if (line.length < 1 || line.length > 200 || line.includes("\n")) {
  throw new Error(`entry line fails the gate: ${line.length} characters`);
}
if (!/vacation/i.test(line) || !/auto-reply/i.test(line)) {
  throw new Error("entry line must read as a vacation auto-reply");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
