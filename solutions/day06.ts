function solvePart1(graph: Map<number, Set<number>>) {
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

    return frontiers[0].keys().next().value;
}

function bfs(graph: Map<number, Set<number>>, sources: number[]) {
    const distances = new Map<number, Map<number, number>>();
    const frontiers = new Map<number, Set<number>>();

    sources.forEach(source => {
        frontiers.set(source, new Set([source]));
        distances.set(source, new Map());
    })

    let distance = 0;
    while (frontiers.keys().some(source => frontiers.get(source)?.size != 0)) {
        for (const source of sources) {
            frontiers.get(source)?.forEach(target => {
                distances.get(source)?.set(target, distance);
            });

            const newFrontier = new Set(
                frontiers.get(source)?.keys().flatMap(
                    source => graph.get(source)!
                ).filter(
                    target => !distances.get(source)?.has(target)
                )
            );

            frontiers.set(source, newFrontier);
        }

        distance++;
    }

    return distances;
}

function verifyGrid(grid: number[][]) {
    const known_coordinates = new Map<number, [number, number]>(
        [[1, [47, 30]], [2, [29, 59]], [3, [56, 35]]]
    );

    const grid_coordinates = new Map<number, [number, number]>();
    for (let x = 0; x < grid.length; x++) {
        for (let y = 0; y < grid.length; y++) {
            if (known_coordinates.has(grid[x][y])) {
                grid_coordinates.set(grid[x][y], [x, y]);
            }
        }
    }

    const offset = [
        grid_coordinates.get(1)![0] - known_coordinates.get(1)![0],
        grid_coordinates.get(1)![1] - known_coordinates.get(1)![1],
    ];

    if (grid_coordinates.get(2)![0] - offset[0] != known_coordinates.get(2)![0]
        || grid_coordinates.get(2)![1] - offset[1] != known_coordinates.get(2)![1]
        || grid_coordinates.get(3)![0] - offset[0] != known_coordinates.get(3)![0]
        || grid_coordinates.get(3)![1] - offset[1] != known_coordinates.get(3)![1]) {
        return false;
    }

    for (let row = 0; row < grid.length; row++) {
        for (let col = 0; col < grid.length; col++) {
            if (grid[row][col] == 2026) {
                console.log(`${row - offset[0]},${col - offset[1]}`);
            }
        }
    }

    return true;
}

function rotateGrid(grid: number[][]) {
    const new_grid: number[][] = Array.from({ length: grid.length }, () => []);

    for (let x = 0; x < grid.length; x++) {
        for (let y = 0; y < grid.length; y++) {
            new_grid[x][y] = grid[y][grid.length - 1 - x];
        }
    }

    return new_grid;
}

function flipGrid(grid: number[][]) {
    const new_grid: number[][] = Array.from({ length: grid.length }, () => []);

    for (let x = 0; x < grid.length; x++) {
        new_grid[x] = grid[x].toReversed();
    }

    return new_grid;
}

function buildGrid(graph: Map<number, Set<number>>) {
    const grid_width = Math.sqrt(graph.size);
    const corners = graph.keys().filter(
        source => graph.get(source)?.size == 2
    ).toArray();

    const distances = bfs(graph, corners);

    let grid: number[][] = Array.from({ length: grid_width }, () => []);

    for (let row = 0; row < grid_width; row++) {
        grid[row] = graph.keys().filter(
            source => distances.get(corners[0])?.get(source)!
                + distances.get(corners[1])?.get(source)! == grid_width + 2 * row - 1
        ).toArray().toSorted(
            (a, b) => distances.get(corners[0])?.get(a)!
                - distances.get(corners[0])?.get(b)!
        );
    }

    let iteration = 0;
    while (!verifyGrid(grid)) {
        if (iteration % 4 == 3) {
            grid = flipGrid(grid);
        } else {
            grid = rotateGrid(grid);
        }
        iteration++;
    }
}


function solvePart2(graph: Map<number, Set<number>>) {

    const corners = graph.keys().filter(
        source => graph.get(source)?.size == 2
    ).toArray();

    const grid = buildGrid(graph);


    return "";
}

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

    console.log("Part 1:");
    console.log(solvePart1(graph));

    console.log("Part 2:");
    console.log(solvePart2(graph));
}
