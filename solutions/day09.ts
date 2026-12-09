const SquareTypeList = ["-", "|", "L", "F", "7", "J", "#", "."] as const;
type SquareType = typeof SquareTypeList[number];

const DirectionList = ["up", "down", "right", "left"] as const;
type Direction = typeof DirectionList[number];

const squareTypeDirections: Record<SquareType, Direction[]> = {
    "-": ["right", "left"],
    "|": ["up", "down"],
    "L": ["up", "right"],
    "F": ["down", "right"],
    "7": ["down", "left"],
    "J": ["up", "left"],
    "#": [],
    ".": [],
}

const squareTypeMicroseconds: Record<SquareType, number> = {
    "-": 3,
    "|": 2,
    "L": 11,
    "F": 5,
    "7": 7,
    "J": 13,
    "#": 0,
    ".": 0,
}

function opposite(direction: Direction): Direction {
    switch (direction) {
        case "down":
            return "up"
        case "left":
            return "right"
        case "right":
            return "left"
        case "up":
            return "down"
    }
}

class Square {
    type: SquareType;

    constructor(char: string) {
        if (!SquareTypeList.includes(char as SquareType)) {
            throw Error(`Invalid square ${char}`);
        }
        this.type = char as SquareType;
    }

    connects(direction: Direction) {
        return squareTypeDirections[this.type].includes(direction);
    }

    potentiallyConnects(direction: Direction) {
        if (this.type == ".") {
            return true;
        }
        return this.connects(direction);
    }
}

class Grid {
    squares: Square[][];

    constructor(text: string) {
        this.squares = text.trim().split("\n").map(
            line => line.split("").map(char => new Square(char))
        )
    }

    at(x: number, y: number) {
        if (x < 0 || x >= this.squares[0].length ||
            y < 0 || y >= this.squares.length) {
            return new Square("#");
        }
        return this.squares[y][x];
    }

    set(x: number, y: number, square_type: SquareType) {
        this.squares[y][x] = new Square(square_type);
    }

    guess(x: number, y: number): SquareType | null {
        const neighbors: Record<Direction, Square> = {
            "right": this.at(x + 1, y),
            "down": this.at(x, y + 1),
            "left": this.at(x - 1, y),
            "up": this.at(x, y - 1),
        };

        const potentialSquareTypes: SquareType[] = [];

        for (const square_type of SquareTypeList.filter(s => s != "#" && s != ".")) {
            const directions = squareTypeDirections[square_type];

            if (directions.every(d => neighbors[d].connects(opposite(d)))) {
                return square_type;
            }

            if (directions.every(d => neighbors[d].potentiallyConnects(opposite(d)))) {
                potentialSquareTypes.push(square_type);
            }
        }

        if (potentialSquareTypes.length == 1) {
            return potentialSquareTypes[0];
        }

        return null;
    }


    solve() {
        let updated = true;
        while (updated) {
            updated = false;
            for (let y = 0; y < this.squares.length; y++) {
                for (let x = 0; x < this.squares.at(0)!.length; x++) {
                    if (this.at(x, y).type != ".") {
                        continue;
                    }

                    const guess = this.guess(x, y);
                    if (guess != null) {
                        this.set(x, y, guess);
                        updated = true;
                    }
                }
            }
        }
    }

    getMicroseconds() {
        return this.squares.map((row, y) =>
            row.map((square, x) => {
                return squareTypeMicroseconds[square.type] * (1 + y + 1000 * x);
            })
        ).flat().reduce((acc, x) => acc + x, 0);
    }

    toString() {
        return this.squares.map(row => row.map(s => s.type).join("")).join("\n");
    }
}

export function solve(input: string) {
    const grid = new Grid(input);

    grid.solve();

    console.log("Part 1:");
    console.log(grid.getMicroseconds());

    console.log("Part 2:");
}
