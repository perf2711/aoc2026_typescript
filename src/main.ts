import { text } from 'node:stream/consumers';
import fs from 'node:fs/promises';
import { Bench } from 'tinybench';
import { program } from 'commander';
import type { Part, Solution } from './common/solution.js';

import year2026 from './2026/index.js';

const years: Record<number, Solution[]> = { 2026: year2026 };

program
  .argument('<year>', 'Year to run.', (v) => parseInt(v))
  .argument('<day>', 'Number of the day to run.', (v) => parseInt(v))
  .argument('[part]', 'Part of the solution to run.', (v) => parseInt(v))
  .option('-b, --bench', 'Run a benchmark.', false)
  .option('-s, --sample', 'Use sample data.', false);

program.parse();

const options = program.opts();
const args = program.processedArgs;
const year = args[0] as number;
const day = args[1] as number;
const part = args[2] as number | undefined;
const bench = options.bench as boolean;
const sample = options.sample as boolean;

const solution = years[year]?.[day - 1];
if (!solution) {
  throw new Error(`No solution for year ${year} and day ${day}`);
}

const data = !process.stdin.isTTY
  ? await text(process.stdin)
  : !sample
    ? await fs.readFile(`./data/${year}/day${day}.txt`, 'utf-8')
    : await fs.readFile(`./data/${year}/day${day}_sample.txt`, 'utf-8');

function runParts(parts: (Part | undefined)[]) {
  for (let i = 0; i < parts.length; i++) {
    const part = parts[i];
    console.log(`Part ${i + 1}:`, part ? part(data) : 'no solution');
  }
}

async function benchParts(parts: (Part | undefined)[]) {
  const bench = new Bench({ name: `Day ${day}` });

  for (let i = 0; i < parts.length; i++) {
    const part = parts[i];
    if (part) {
      bench.add(`part ${i + 1}`, () => part(data));
    }
  }

  await bench.run();

  console.log(bench.name);
  console.table(bench.table());
}

const parts: (Part | undefined)[] = [];
if (part) {
  if (!solution[part - 1]) {
    throw new Error(`No part ${part} for solution.`);
  }
  parts.push(solution[part - 1]);
} else {
  parts.push(...solution);
}

if (!bench) {
  runParts(parts);
} else {
  await benchParts(parts);
}
