export function descending(a: number, b: number) {
    return b - a;
}

export function ascending(a: number, b: number) {
    return -descending(a, b);
}