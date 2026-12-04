import { solution } from '../common/solution.js';

type TreeOrGround = '#' | '.';

function loadMap(input: string): TreeOrGround[][] {
  return input.split('\n').map((l) => l.split('')) as TreeOrGround[][];
}

function isTree(map: TreeOrGround[][], x: number, y: number) {
  return map[x]?.[y] === '#';
}

function part1(input: string) {
  const map = loadMap(input);

  let count = 0;
  for (let x1 = 0; x1 < map.length; x1++) {
    const column = map[x1]!;
    for (let y = 0; y < column.length; y++) {
      if (!isTree(map, x1, y)) {
        continue;
      }

      for (let x2 = x1 + 1; x2 < map.length; x2++) {
        if (!isTree(map, x2, y)) {
          continue;
        }

        const width = x2 - x1;
        if (isTree(map, x1, y + width) && isTree(map, x2, y + width)) {
          count++;
        }
      }
    }
  }

  return count;
}

function part2(input: string) {
  const map = loadMap(input);

  let count = 0;
  for (let x1 = 0; x1 < map.length; x1++) {
    const column = map[x1]!;
    for (let y1 = 0; y1 < column.length; y1++) {
      if (!isTree(map, x1, y1)) {
        continue;
      }

      for (let x2 = x1 + 1; x2 < map.length; x2++) {
        for (let y2 = y1; y2 < column.length; y2++) {
          if (x2 === x1 && y2 === y1) {
            continue;
          }

          if (!isTree(map, x2, y2)) {
            continue;
          }

          const deltaX = x2 - x1;
          const deltaY = y2 - y1;

          const x3 = x1 + (deltaX + deltaY) / 2;
          const y3 = y1 + (deltaY - deltaX) / 2;

          const x4 = x1 + (deltaX - deltaY) / 2;
          const y4 = y1 + (deltaY + deltaX) / 2;

          if (isTree(map, x3, y3) && isTree(map, x4, y4)) {
            count++;
          }
        }
      }
    }
  }

  return count;
}

export default solution(part1, part2);
