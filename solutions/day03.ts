class Coordinates {
    readonly x: number;
    readonly y: number;

    constructor(x: number, y: number) {
        this.x = x;
        this.y = y;
    }
}

class Square {
    topLeft: Coordinates;
    width: number;

    constructor(topLeft: Coordinates, width: number) {
        this.topLeft = topLeft;
        this.width = width;
    }

    cornersAreTrees(treeMap: boolean[][]) {
        return [[0, 0], [0, this.width], [this.width, 0], [this.width, this.width]].map(
            ([x_offset, y_offset]) => treeMap[this.topLeft.y + y_offset][this.topLeft.x + x_offset]
        ).every(Boolean)
    }

    fitsIn(treeMap: boolean[][]) {
        return this.topLeft.y + this.width < treeMap.length && this.topLeft.x + this.width < treeMap[0].length;
    }
}

function countSquaresForTopLeft(treeMap: boolean[][], topLeft: Coordinates) {
    let square = new Square(topLeft, 1);
    let c = 0;


    while (square.fitsIn(treeMap)) {
        if (square.cornersAreTrees(treeMap)) {
            c++;
        }
        square.width++;
    }

    return c;
}

class TiltedSquare {
    topLeft: Coordinates;
    offset: [number, number];

    constructor(topLeft: Coordinates, offset: [number, number]) {
        this.topLeft = topLeft;
        this.offset = offset;
    }

    getCorners() {
        const corners: [number, number][] = [[this.topLeft.x, this.topLeft.y]];
        corners.push([corners.at(-1)![0] + this.offset[0], corners.at(-1)![1] + this.offset[1]]);
        corners.push([corners.at(-1)![0] - this.offset[1], corners.at(-1)![1] + this.offset[0]]);
        corners.push([corners.at(-1)![0] - this.offset[0], corners.at(-1)![1] - this.offset[1]]);

        return corners;
    }

    cornersAreTrees(treeMap: boolean[][]) {
        return this.getCorners().map(([x, y]) => treeMap[y][x]).every(Boolean)
    }

    fitsIn(treeMap: boolean[][]) {
        return this.getCorners().map(
            ([x, y]) => y >= 0 && y < treeMap.length && x >= 0 && x < treeMap[0].length
        ).every(Boolean)
    }
}

function countTiltedSquaresForTopLeft(treeMap: boolean[][], topLeft: Coordinates) {
    let c = 0;
    let square = new TiltedSquare(topLeft, [1, 0]);

    while (square.fitsIn(treeMap)) {
        while (square.fitsIn(treeMap)) {
            if (square.cornersAreTrees(treeMap)) {
                c++;
            }
            square.offset[1]++;
        }

        square.offset[1] = 0;
        square.offset[0]++;
    }

    return c;
}

export function solve(input: string) {
    const treeMap = input.trim().split("\n").map(
        line => [...line].map(char => char == "#")
    )

    const totalSquares = Array.from({ length: treeMap.length }, (_, y) =>
        Array.from({ length: treeMap.at(0)!.length }, (_, x) => [x, y] as [number, number])
    ).flat().map(
        ([x, y]) => countSquaresForTopLeft(treeMap, new Coordinates(x, y))
    ).reduce((sum, value) => sum + value, 0);

    console.log("Part 1:");
    console.log(totalSquares);

    const totalTiltedSquares = Array.from({ length: treeMap.length }, (_, y) =>
        Array.from({ length: treeMap.at(0)!.length }, (_, x) => [x, y] as [number, number])
    ).flat().map(
        ([x, y]) => countTiltedSquaresForTopLeft(treeMap, new Coordinates(x, y))
    ).reduce((sum, value) => sum + value, 0);

    console.log("Part 1:");
    console.log(totalTiltedSquares);
}
