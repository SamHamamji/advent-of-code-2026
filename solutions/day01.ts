export function solve(input: string) {
    const ids = input.trimEnd().split("\n").map(value => parseInt(value));

    const ids_histogram = ids.reduce((prev, curr) =>
        prev.set(curr, 1 + (prev.get(curr) ?? 0))
        , new Map<number, number>());

    const ids_sorted_by_frequency = ids_histogram.keys().toArray().toSorted((a, b) =>
        (ids_histogram.get(a) ?? 0) - (ids_histogram.get(b) ?? 0));

    console.log("Part 1:");
    console.log(ids_sorted_by_frequency.slice(-3).reduce((prev, curr) => prev * curr, 1))

    console.log("Part 2:");
    console.log(ids_sorted_by_frequency.slice(0, 3).reduce((prev, curr) => prev * curr, 1))
}
