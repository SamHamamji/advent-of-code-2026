class Instruction {
    operand_1: number;
    operation_type: "+" | "-";
    operand_2: number;
    condition_type: "<" | ">" | null;
    condition_operand: number;

    constructor(line: string) {
        const [operation, condition] = line.split(" if ");

        const [operand1, operation_type, operand2] = operation.replace("acc = ", "").split(" ");
        this.operand_1 = Number(operand1);
        this.operation_type = operation_type as typeof this.operation_type;
        this.operand_2 = Number(operand2);

        const [_, condition_type, condition_operand] =
            (condition == undefined) ? [0, null, 0] : condition.split(" ");
        this.condition_type = condition_type as typeof this.condition_type;
        this.condition_operand = Number(condition_operand);
    }

    testCondition(acc: number) {
        return this.condition_type == null ||
            (this.condition_type == "<" && acc < this.condition_operand) ||
            (this.condition_type == ">" && acc > this.condition_operand);
    }
}

class Range {
    start: number;
    end: number;

    constructor(start: number, end = start + 1) {
        this.start = start;
        this.end = end;
    }

    size() {
        return this.end - this.start
    }

    contains(n: number) {
        return this.start <= n && n < this.end;
    }

    split(instruction: Instruction) {
        if (instruction.condition_type == "<"
            && this.contains(instruction.condition_operand - 1)
            && this.contains(instruction.condition_operand)
        ) {
            return [
                new Range(this.start, instruction.condition_operand),
                new Range(instruction.condition_operand, this.end),
            ]
        }

        if (instruction.condition_type == ">"
            && this.contains(instruction.condition_operand)
            && this.contains(instruction.condition_operand + 1)
        ) {
            return [
                new Range(this.start, instruction.condition_operand + 1),
                new Range(instruction.condition_operand + 1, this.end),
            ]
        }

        return [this];
    }
}

export function solve(input: string) {
    const instructions = input.trim().split("\n").map(
        line => new Instruction(line)
    );

    let acc = 2026;
    for (const i of instructions) {
        const [value_1, value_2] = [i.operand_1, i.operand_2]
            .map(x => (Number.isNaN(x)) ? acc : x);

        if (!i.testCondition(acc)) {
            continue;
        }

        acc = value_1 + (i.operation_type === "+" ? 1 : -1) * value_2;
    }

    console.log("Part 1:");
    console.log(acc);

    let ranges: Range[] = [new Range(2026)];
    instructions.toReversed().forEach(i => {
        const newRanges: Range[] = [];

        const inv = (element: number) => Number.isNaN(i.operand_1)
            ? element + (i.operation_type == "+" ? -1 : 1) * i.operand_2
            : (i.operation_type == "+" ? 1 : -1) * (element - i.operand_1);

        ranges.flatMap(range => range.split(i)).forEach(range => {
            if (!i.testCondition(range.start)) {
                newRanges.push(range);
            }

            let [start, end] = [inv(range.start), inv(range.end - 1)]
                .toSorted((a, b) => a - b);
            end++;
            if (i.condition_type == "<") {
                end = Math.min(i.condition_operand, end);
            }
            if (i.condition_type == ">") {
                start = Math.max(i.condition_operand + 1, start);
            }
            if (start < end) {
                newRanges.push(new Range(start, end));
            }
        });

        ranges = newRanges.toSorted((a, b) => a.start - b.start).reduce(
            (acc, range) => {
                if (acc.length == 0) {
                    return [range];
                }

                const last = acc[acc.length - 1];
                if (last.end >= range.start) {
                    last.end = Math.max(last.end, range.end);
                } else {
                    acc.push(range);
                }

                return acc;
            }, [] as Range[]
        );
    });

    console.log("Part 2:");
    console.log(ranges.reduce((acc, range) => acc + range.size(), 0));
}
