import { solution } from '../common/solution.js';

export function calculate(input: string, sort: (a: number, b: number) => number) {
  return [
    ...input
      .split('\n')
      .map((v) => parseInt(v))
      .reduce((values, current) => values.set(current, (values.get(current) ?? 0) + 1), new Map<number, number>()),
  ]
    .toSorted(([, aCount], [, bCount]) => sort(aCount, bCount))
    .slice(0, 3)
    .reduce((prev, [current]) => prev * current, 1);
}

function part1(input: string) {
  return calculate(input, (a, b) => b - a);
}

function part2(input: string) {
  return calculate(input, (a, b) => a - b);
}

export default solution(part1, part2);
