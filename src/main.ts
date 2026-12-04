import { text } from 'node:stream/consumers';
import fs from 'node:fs/promises';
import { Bench } from 'tinybench';
import { program } from 'commander';

import day1 from './day1.js';
import day2 from './day2.js';
import day3 from './day3.js';
import day4 from './day4.js';
import type { Part } from './common/solution.js';

const solutions = [day1, day2, day3, day4];

program
  .argument('<day>', 'Number of the day to run.', (v) => parseInt(v))
  .argument('[part]', 'Part of the solution to run.', (v) => parseInt(v))
  .option('-b, --bench', 'Run a benchmark.', false)
  .option('-s, --sample', 'Use sample data.', false);

program.parse();

const options = program.opts();
const args = program.processedArgs;
const day = args[0] as number;
const part = args[1] as number | undefined;
const bench = options.bench as boolean;
const sample = options.sample as boolean;

const solution = solutions[day - 1];
if (!solution) {
  throw new Error(`No solution for day ${day}`);
}

const data = !process.stdin.isTTY
  ? await text(process.stdin)
  : !sample
    ? await fs.readFile(`./data/day${day}.txt`, 'utf-8')
    : await fs.readFile(`./data/day${day}_sample.txt`, 'utf-8');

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
