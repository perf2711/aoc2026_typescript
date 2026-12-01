import { text } from 'node:stream/consumers';
import fs from 'node:fs/promises';
import day1 from './day1.js';

const solutions = [day1];

const dayNo = parseInt(process.argv[2]!);
if (isNaN(dayNo)) {
  throw new Error('Day number expected as first argument');
}

const solution = solutions[dayNo - 1];
if (!solution) {
  throw new Error(`No solution for day ${dayNo}`);
}

const data = !process.stdin.isTTY
  ? await text(process.stdin)
  : !process.env.SAMPLE
    ? await fs.readFile(`./data/day${dayNo}.txt`, 'utf-8')
    : await fs.readFile(`./data/day${dayNo}_sample.txt`, 'utf-8');

for (let i = 0; i < solution.length; i++) {
  const part = solution[i];
  console.log(`Part ${i + 1}:`, part ? part(data) : 'no solution');
}
