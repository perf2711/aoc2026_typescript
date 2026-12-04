import { solution } from '../common/solution.js';

function checkSameChars(barcode: string, offset: number, jump: number) {
  let checkedChar = '?';
  for (let i = offset; i < barcode.length; i += jump) {
    const char = barcode[i]!;
    if (checkedChar === '?') {
      if (char !== '?') {
        checkedChar = char;
      } else {
        continue;
      }
    }

    if (char === '?') {
      continue;
    }

    if (char !== checkedChar) {
      return false;
    }
  }

  return true;
}

function getShortestInstructionLength(barcode: string): number {
  let length = 1;
  for (; length < barcode.length; length++) {
    let failed = false;

    for (let offset = 0; offset < length; offset++) {
      if (!checkSameChars(barcode, offset, length)) {
        failed = true;
        break;
      }
    }

    if (!failed) {
      return length;
    }
  }

  return length;
}

function part1(input: string) {
  return input
    .split('\n')
    .map(getShortestInstructionLength)
    .reduce((sum, i) => sum + i, 0);
}

function part2(input: string) {
  return getShortestInstructionLength(input.replaceAll('\n', ''));
}

export default solution(part1, part2);
