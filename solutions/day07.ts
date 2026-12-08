import { Matrix, pseudoInverse } from "ml-matrix";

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
}

export function solve(input: string) {
    const instructions = input.trim().split("\n").map(text => new Instruction(text));

    const vars: string[] = [];
    const seen = new Set<string>();
    for (const inst of instructions) {
        for (const p of [inst.location, ...inst.dependencies]) {
            if (!seen.has(p)) { seen.add(p); vars.push(p); }
        }
    }
    const vid = new Map(vars.map((v, i) => [v, i]));

    const solveAxis = (axis: 0 | 1) => {
        const A = instructions.map(inst => {
            const row = Array(vars.length).fill(0);
            if (inst.type === "location") {
                row[vid.get(inst.location)!] = 1;
            } else if (inst.type === "offset") {
                row[vid.get(inst.location)!] = 1;
                row[vid.get(inst.dependencies[0])!] = -1;
            } else {
                row[vid.get(inst.location)!] = 2;
                row[vid.get(inst.dependencies[0])!] = -1;
                row[vid.get(inst.dependencies[1])!] = -1;
            }
            return row;
        });
        const b = instructions.map(inst => {
            if (inst.type === "location") return inst.offset![axis];
            if (inst.type === "offset") return inst.offset![axis];
            return 0;
        });
        return pseudoInverse(new Matrix(A)).mmul(Matrix.columnVector(b)).to1DArray();
    };

    const xs = solveAxis(0);
    const ys = solveAxis(1);
    const coordinates = new Map<string, [number, number]>();
    vars.forEach((v, i) => coordinates.set(v, [Math.round(xs[i]), Math.round(ys[i])]));

    console.log("Part 1:");
    console.log(coordinates.get("SHOVEL")!.join(","));

    console.log("Part 2:");
    console.log(coordinates.get("X")!.join(","));
}
