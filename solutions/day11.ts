class Instruction {
    operand_1: number;
    operation_type: "+" | "-";
    operand_2: number;
    condition_operand_1: number;
    condition_type: "<" | ">" | null;
    condition_operand_2: number;

    constructor(line: string) {
        const [operation, condition] = line.split(" if ");

        const [operand1, operation_type, operand2] = operation.replace("acc = ", "").split(" ");
        this.operand_1 = Number(operand1);
        this.operation_type = operation_type as typeof this.operation_type;
        this.operand_2 = Number(operand2);

        const [condition_operand_1, condition_type, condition_operand_2] =
            (condition == undefined) ? [0, null, 0] : condition.split(" ");
        this.condition_operand_1 = Number(condition_operand_1);
        this.condition_type = condition_type as typeof this.condition_type;
        this.condition_operand_2 = Number(condition_operand_2);
    }
}

export function solve(input: string) {
    const instructions = input.trim().split("\n").map(
        line => new Instruction(line)
    );

    let acc = 2026;
    for (const i of instructions) {
        const [value_1, value_2, c_value_1, c_value_2] = [
            i.operand_1, i.operand_2, i.condition_operand_1, i.condition_operand_2
        ].map(x => (Number.isNaN(x)) ? acc : x);

        if ((i.condition_type == "<" && c_value_1 >= c_value_2) ||
            (i.condition_type == ">" && c_value_1 <= c_value_2)) {
            continue;
        }

        acc = value_1 + (i.operation_type === "+" ? 1 : -1) * value_2;
    }

    console.log("Part 1:");
    console.log(acc);

    console.log("Part 2:");
}
