import { solution } from '../common/solution.js';

const pattern = 'roygbv';

function distanceBetween(from: string, to: string) {
  if (from === to) {
    return pattern.length;
  }

  const fromIndex = pattern.indexOf(from);
  const toIndex = pattern.indexOf(to);
  if (fromIndex < toIndex) {
    return toIndex - fromIndex;
  }
  return toIndex - fromIndex + pattern.length;
}

function part1(input: string) {
  return [...input].reduce<[number, string]>(
    ([distance, current], next) => [distance + distanceBetween(current, next), next],
    [0, pattern[0]!],
  )[0];
}

function part2(input: string) {
  const sortPattern = pattern[0] + [...pattern.slice(1)].toReversed().join('');
  return part1([...input].toSorted((a, b) => sortPattern.indexOf(a) - sortPattern.indexOf(b)).join(''));
}

export default solution(part1, part2);
