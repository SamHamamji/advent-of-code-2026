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

        const neighbors = frontier.map(({ x, y }) =>
            [{ x: x + 1, y }, { x, y: y + 1 }, { x: x - 1, y }, { x, y: y - 1 }]
        ).flat();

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


export function solve(input: string) {
    const grids = input.trim().split("\n\n").map(
        grid_input => grid_input.split("\n").map(
            line => line.split("") as Square[]
        )
    );

    console.log("Part 1:");
    console.log(grids.reduce((acc, grid) => acc * solveGrid(grid), 1));

    console.log("Part 2:");
}
