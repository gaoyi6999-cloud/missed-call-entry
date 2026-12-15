import { mkdirSync, writeFileSync } from "node:fs";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });

const parts = [
  "Sorry — I was locked out in my slippers holding a leaking trash bag,",
  "and my phone was having a great time inside.",
];
const line = parts.join(" ");

writeFileSync(`${outputDir}/entry.txt`, line);
console.log(line);
