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

    let priorSet = new Set([2026]);
    instructions.toReversed().forEach(i => {
        const toAdd: number[] = [];
        const toDelete: number[] = [];
        priorSet.forEach(element => {
            if (i.testCondition(element)) {
                toDelete.push(element);
            }

            const previous = Number.isNaN(i.operand_1)
                ? element + (i.operation_type == "+" ? -1 : 1) * i.operand_2
                : (i.operation_type == "+" ? 1 : -1) * (element - i.operand_1);

            if (i.testCondition(previous)) {
                toAdd.push(previous);
            }
        });

        for (const element of toDelete) {
            priorSet.delete(element);
        }
        for (const element of toAdd) {
            priorSet.add(element);
        }

        console.log(`Prior set size: ${priorSet.size}`)
        if (priorSet.size > 1000000) {
            console.log("Too expensive, stopping");
            process.exit(0);
        }
    });

    console.log("Part 2:");
    console.log(priorSet.size);
}
