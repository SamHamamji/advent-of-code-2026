class Instruction {
    location: string;
    dependencies: string[];
    offset: [number, number] | null;
    type: "location" | "offset" | "between";

    constructor(text: string) {
        const split = text.split(" ");
        this.location = split.at(0)!;
        if (split.includes("at")) {
            this.type = "location";
            this.dependencies = [];
            this.offset = split.at(-1)?.split(",").map(Number) as [number, number];
        } else if (split.includes("between")) {
            this.type = "between";
            this.dependencies = [split.at(-1)!, split.at(-3)!];
            this.offset = null;
        } else {
            this.type = "offset";
            this.dependencies = [split.at(-1)!];
            this.offset = split.at(-3)?.split(",").map(Number) as [number, number];
        }
    }

    toString() {
        switch (this.type) {
            case "location":
                return `Set ${this.location} at ${this.offset}`
            case "offset":
                return `Set ${this.location} ${this.offset} from ${this.dependencies}`
            case "between":
                return `Set ${this.location} between ${this.dependencies}`
        }
    }
}

function applyInstruction(coordinates: Map<string, [number, number]>, instruction: Instruction) {
    const unknowns = [instruction.location, ...instruction.dependencies]
        .filter(location => !coordinates.has(location));

    if (unknowns.length >= 2) {
        return false;
    } else if (unknowns.length == 0) {
        console.log(`Instruction ${instruction} is already satisfied`);
    }

    console.log(`Applying instruction: ${instruction}`);

    if (instruction.type == "location") {
        coordinates.set(instruction.location, instruction.offset!);
    } else if (instruction.type == "offset") {
        if (unknowns[0] == instruction.location) {
            const known = coordinates.get(instruction.dependencies[0])!;
            coordinates.set(instruction.location, [
                known[0] + instruction.offset![0],
                known[1] + instruction.offset![1],
            ]);
        } else {
            const known = coordinates.get(instruction.location)!;
            coordinates.set(instruction.dependencies[0], [
                known[0] - instruction.offset![0],
                known[1] - instruction.offset![1],
            ]);
        }
    } else if (instruction.type == "between") {
        const first = coordinates.get(instruction.dependencies[0]);
        const second = coordinates.get(instruction.dependencies[1]);
        const middle = coordinates.get(instruction.location);

        if (middle == undefined) {
            coordinates.set(instruction.location,
                [(first![0] + second![0]) / 2, (first![1] + second![1]) / 2],
            );
        }
        if (first == undefined) {
            coordinates.set(instruction.dependencies[0],
                [2 * middle![0] - second![0], 2 * middle![1] - second![1]],
            );
        }
        if (second == undefined) {
            coordinates.set(instruction.dependencies[1],
                [2 * middle![0] - first![0], 2 * middle![1] - first![1]],
            );
        }
    }

    return true;
}


export function solve(input: string) {
    const instructions = new Set(
        input.trim().split("\n").map(text => new Instruction(text))
    );
    const coordinates = new Map<string, [number, number]>();

    let updated = true;
    let i = 0;
    while (updated) {
        updated = false;
        for (const instruction of instructions) {
            if (applyInstruction(coordinates, instruction)) {
                instructions.delete(instruction);
                updated = true;
            }
        }
        console.log(`Iteration ${i++}, ${instructions.size} remaining instructions`);
    }

    console.log("Part 1:");
    console.log(coordinates.get("SHOVEL")!.join(","));

    console.log("Part 2:");
    console.log(coordinates.get("X")!.join(","));
}
