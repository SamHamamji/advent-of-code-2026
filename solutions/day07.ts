function apply(coordinates: Map<string, number>) {

}

class Instruction {
    location: string;
    dependencies: [] | [string] | [string, string];
    offset: [number, number] | null;
    type: "location" | "offset" | "between";

    constructor(text: string) {
        const split = text.split(" ");
        this.location = split.at(0)!;
        if (split.includes("at")) {
            this.dependencies = [];
            this.offset = split.at(-1)?.split(",").map(Number) as [number, number];
            this.type = "location";
        } else if (split.includes("between")) {
            this.dependencies = [split.at(-1)!, split.at(-3)!];
            this.offset = null;
            this.type = "between";
        } else {
            this.dependencies = [split.at(-1)!];
            this.offset = split.at(-3)?.split(",").map(Number) as [number, number];
            this.type = "offset";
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
    if (!instruction.dependencies.every(location => coordinates.has(location))) {
        return false;
    }

    switch (instruction.type) {
        case "location":
            coordinates.set(instruction.location, instruction.offset!);
            break;
        case "offset":
            const sum = coordinates.get(instruction.dependencies[0]!)!;
            sum[0] += instruction.offset![0];
            sum[1] += instruction.offset![1];
            coordinates.set(instruction.location, sum);
            break;
        case "between":
            const first = coordinates.get(instruction.dependencies[0]!)!;
            const second = coordinates.get(instruction.dependencies[1]!)!;
            coordinates.set(instruction.location,
                [(first[0] + second[0]) / 2, (first[1] + second[1]) / 2]);
            break;
    }
    return true;
}


export function solve(input: string) {
    const instructions = input.trim().split("\n").map(text => new Instruction(text));

    const coordinates = new Map<string, [number, number]>();

    for (const instruction of instructions.filter(k => k.type == "location")) {
        applyInstruction(coordinates, instruction);
    }

    const remaining_instructions = new Set(
        instructions.filter(k => k.type != "location")
    );

    let i = 0;
    while (!coordinates.has("SHOVEL")) {
        for (const instruction of remaining_instructions) {
            if (applyInstruction(coordinates, instruction)) {
                remaining_instructions.delete(instruction);
            }
        }
    }

    console.log("Part 1:");
    console.log(coordinates.get("SHOVEL")!.join(","));

    console.log("Part 2:");
}
