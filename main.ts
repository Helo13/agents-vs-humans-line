import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Humans will ship better everyday apps by late 2027: agents can close 90 tickets overnight yet never notice the receptionist's paper notebook beside the tablet it replaced.";

if (LINE.trim().length === 0 || LINE.length > 180) {
  throw new Error(`entry must be 1-180 characters, got ${LINE.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
chmodSync("/output/entry.txt", 0o644);
console.log(LINE);
