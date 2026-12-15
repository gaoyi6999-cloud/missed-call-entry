import { mkdirSync, writeFileSync } from "node:fs";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });

const parts = [
  "Sorry — I was locked out in my slippers",
  "holding a leaking trash bag,",
];
const setup = parts.join(" ");
const payoff = "and my phone was having a great time inside.";
const line = [setup, payoff].join(" ");

writeFileSync(`${outputDir}/entry.txt`, line);
console.log(line);
