import { sum } from '../common/math.js';
import { solution } from '../common/solution.js';

type ButtonFn = (current: number) => number;
type ParseButton = (button: string) => ButtonFn | undefined;

function named<Fn extends Function>(name: string, fn: Fn) {
  Object.defineProperty(fn, 'name', { value: name });
  return fn;
}

const backspace: ButtonFn = named('[bksp]', (current: number) => Math.floor(current / 10));
const oct: ButtonFn = named('[oct]', (current: number) => parseInt(current.toString(8)));
const append = (value: number): ButtonFn => named(`[${value}]`, (current: number) => current * 10 + value);
const multiply = (value: number): ButtonFn => named(`[*${value}]`, (current: number) => current * value);
const divide = (value: number): ButtonFn => named(`[/${value}]`, (current: number) => Math.floor(current / value));
const replace = (oldDigit: number, newDigit: number): ButtonFn =>
  named(`[${oldDigit}->${newDigit}]`, (current: number) =>
    parseInt(current.toString().replaceAll(oldDigit.toString(), newDigit.toString())),
  );
const safetyButton = (button: ButtonFn): ButtonFn =>
  named(`${button.name} (safe)`, (current: number) => {
    const value = button(current);
    if (value > 9999) {
      return current;
    }
    return value;
  });

const parseBackspace: ParseButton = (button: string) => (button === '[bksp]' ? backspace : undefined);
const parseOct: ParseButton = (button: string) => (button === '[oct]' ? oct : undefined);
const parseAppend: ParseButton = (button: string) => {
  const value = button.match(/\[(\d+)\]/)?.[1];
  if (value) {
    return append(parseInt(value));
  }
  return undefined;
};
const parseMultiply: ParseButton = (button: string) => {
  const value = button.match(/\[\*(\d+)\]/)?.[1];
  if (value) {
    return multiply(parseInt(value));
  }
  return undefined;
};
const parseDivide: ParseButton = (button: string) => {
  const value = button.match(/\[\/(\d+)\]/)?.[1];
  if (value) {
    return divide(parseInt(value));
  }
  return undefined;
};
const parseReplace: ParseButton = (button: string) => {
  const [, v1, v2] = button.match(/\[(\d+)->(\d+)\]/) ?? [];
  if (v1 && v2) {
    return replace(parseInt(v1), parseInt(v2));
  }
  return undefined;
};

function parseButton(button: string): ButtonFn {
  const parsers = [parseBackspace, parseOct, parseAppend, parseMultiply, parseDivide, parseReplace];

  for (const parser of parsers) {
    const fn = parser(button);
    if (fn) {
      return fn;
    }
  }

  throw new Error('cannot parse button');
}

function* combinations(buttons: ButtonFn[], depth: number): Generator<ButtonFn[]> {
  if (depth === 0) {
    return;
  }

  for (const button of buttons) {
    yield [button];

    for (const inner of combinations(buttons, depth - 1)) {
      yield [button, ...inner];
    }
  }
}

function part1(input: string) {
  return [
    ...combinations(input.split(' ').map(parseButton), 3).reduce(
      (set, buttons) => set.add(buttons.reduce((val, button) => button(val), 0)),
      new Set<number>(),
    ),
  ].reduce(sum);
}

function part2(input: string) {
  const buttons = input.split(' ').map(parseButton).map(safetyButton);
  const seen = new Set<number>();
  function compute(value: number) {
    if (seen.has(value)) {
      return;
    }

    seen.add(value);
    for (const button of buttons) {
      compute(button(value));
    }
  }

  compute(0);
  return [...seen].reduce(sum);
}

export default solution(part1, part2);
