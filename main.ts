import { mkdirSync, writeFileSync } from "node:fs";
// Revised: time + place + bite location kept, fan-dodge adds the laugh; max 100 chars.
const line =
  "3:07 a.m. behind the curtain: I dodged the fan and bit the one ankle outside your blanket.";
if (line.length > 100) throw new Error(`line too long: ${line.length}`);
if (line.includes("\n")) throw new Error("entry must be exactly one line");
try { mkdirSync("/output", { recursive: true }); } catch { mkdirSync("output", { recursive: true }); }
writeFileSync("/output/entry.txt", line + "\n");
console.log(line);
console.log(`characters: ${line.length}`);
