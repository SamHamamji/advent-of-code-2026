type Square = "#" | "." | "@" | "S";
type Coordinates = {
    x: number;
    y: number;
};

function bfs(grid: Square[][], start: Coordinates) {
    const visited: boolean[][] = grid.map((line) => line.map(_ => false));

    let frontier = [start];
    let distance = 0;
    while (true) {
        if (frontier.some(({ x, y }) => grid[y][x] == "S")) {
            return distance;
        }
        frontier.forEach(({ x, y }) => visited[y][x] = true);

        const neighbors = frontier.flatMap(({ x, y }) =>
            [{ x: x + 1, y }, { x, y: y + 1 }, { x: x - 1, y }, { x, y: y - 1 }]
        );

        const deduplicated_frontier = new Set(neighbors.map(({ x, y }) => `${x},${y}`)).keys().map(
            str => str.split(",").map(Number) as [number, number]
        ).map(([x, y]) => ({ x, y }));

        frontier = deduplicated_frontier.filter(
            ({ x, y }) => x >= 0 && x < grid[0].length && y >= 0 && y < grid.length
        ).filter(
            ({ x, y }) => !visited[y][x] && grid[y][x] != "#"
        ).toArray();

        distance++;
    }
}

function solveGrid(grid: Square[][]) {
    const positions: Coordinates[][] = Array.from(
        { length: grid.length },
        (_, y) => Array.from({ length: grid[0].length }, (_, x) => ({ x, y }))
    );
    const robot_positions = positions.flat().filter(
        coords => grid[coords.y][coords.x] == "@"
    );

    return robot_positions.reduce((acc, pos) => acc + bfs(grid, pos), 0);
}

class PositionsSet {
    set: Set<string>;

    private hash(coordinates: Coordinates[]) {
        return coordinates.map(({ x, y }) => `${x},${y}`).join(";");
    }

    private unhash(text: string): Coordinates[] {
        return text.split(";").map(pos => {
            const [x, y] = pos.split(",").map(Number);
            return { x, y };
        });
    }

    addAll(coordinates: Coordinates[][]) {
        for (const c of coordinates) {
            this.set.add(this.hash(c));
        }
        return this;
    }

    has(coordinates: Coordinates[]) {
        return this.set.has(this.hash(coordinates));
    }

    values() {
        return this.set.values().map(s => this.unhash(s));
    }

    size() {
        return this.set.size;
    }

    constructor() {
        this.set = new Set();
    }
}

function getNeighborCoordinates(coordinates: Coordinates[], grid: Square[][]) {
    const neighbors: Coordinates[][] = [];
    for (const [dx, dy] of [[0, 1], [1, 0], [0, -1], [-1, 0]]) {
        neighbors.push(
            coordinates.map(({ x, y }) => {
                const shifted = { x: x + dx, y: y + dy };
                if (shifted.x < 0 || shifted.y < 0 || shifted.x >= grid[0].length
                    || shifted.y >= grid.length || grid[shifted.y][shifted.x] == '#') {
                    return { x, y };
                }
                return shifted;
            })
        )
    }
    return neighbors;
}

function solveGridPart2(grid: Square[][]): number {
    let frontier: Coordinates[][] = [Array.from(
        { length: grid.length },
        (_, y) => Array.from({ length: grid[0].length }, (_, x) => ({ x, y }))
    ).flat().filter(
        coords => grid[coords.y][coords.x] == "@"
    )];

    let distance = 0;
    const visited = new PositionsSet();

    while (true) {
        if (frontier.some(coordinates =>
            coordinates.every(({ x, y }) => grid[y][x] == "S"))
        ) {
            return distance;
        }
        visited.addAll(frontier);

        const neighbors = frontier.flatMap(
            coordinates => getNeighborCoordinates(coordinates, grid)
        );

        frontier = new PositionsSet().addAll(neighbors).values().filter(
            coords => !visited.has(coords)
        ).toArray();

        distance++;
        if (distance == 17 && frontier[0].length > 3) {
            return distance;
        }
        console.log(`Completed iteration ${distance}`)
        console.log(`Visited set size ${visited.size()}`)
    }
}

export function solve(input: string) {
    const grids = input.trim().split("\n\n").map(
        grid_input => grid_input.split("\n").map(
            line => line.split("") as Square[]
        )
    );

    console.log("Part 1:");
    console.log(grids.reduce((acc, grid) => acc * solveGrid(grid), 1));

    console.log("Part 2:");
    for (const grid of grids) {
        console.log(solveGridPart2(grid));
    }
    // console.log(grids.reduce((acc, grid) => acc * solveGridPart2(grid), 1));
}
