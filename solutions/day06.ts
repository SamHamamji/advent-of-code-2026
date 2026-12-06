export function solve(input: string) {
    const graph = new Map<number, Set<number>>(
        input.trim().split("\n").map(line => {
            const [source, targets] = line.split("-", 2) as [string, string];

            return [Number(source), new Set(targets.split(",").map(Number))] as [number, Set<number>];
        })
    );

    for (const [source, targets] of graph) {
        for (const target of targets) {
            if (!graph.has(target)) {
                graph.set(target, new Set<number>());
            }
            graph.get(target)?.add(source);
        }
    }

    const corners = graph.keys().filter(
        source => graph.get(source)?.size == 2
    ).toArray();

    let explored = new Set<number>();
    let frontiers = corners.map(c => new Set([c]));

    do {
        for (const frontier of frontiers) {
            explored = explored.union(frontier);
        }

        frontiers = frontiers.map(
            frontier => new Set(
                frontier.values().flatMap(x => graph.get(x)!)
            ).difference(explored)
        );
    } while (frontiers.some(f => f.size > 1));

    console.log("Part 1:");
    console.log(frontiers[0].keys().next().value);

    console.log("Part 2:");
}
