export type Part = (input: string) => unknown;
export type Solution = [part1?: Part, part2?: Part];

export function solution(...parts: Solution) {
  return parts;
}
