function canGenerateWithInstructions(barcode: string, instructions_num: number) {
    const instructions: (null | string)[] =
        Array.from({ length: instructions_num }, () => null);

    for (let i = 0; i < barcode.length; i++) {
        const char = barcode[i];
        if (char == "?") {
            continue;
        }

        const instruction_index = i % instructions.length;
        if (instructions[instruction_index] != null &&
            instructions[instruction_index] != char
        ) {
            return false;
        }

        instructions[instruction_index] = char;
    }

    return true;
}

function getMinimumInstructions(barcode: string) {
    let i = 1;

    while (!canGenerateWithInstructions(barcode, i)) {
        i++;
    }

    return i;
}

export function solve(input: string) {
    const barcodes = input.trim().split("\n");

    const totalInstructions = barcodes
        .map(getMinimumInstructions)
        .reduce((a, b) => a + b, 0);

    console.log("Part 1:");
    console.log(totalInstructions);

    const full_barcode = input.replaceAll("\n", "");

    console.log("Part 2:");
    console.log(getMinimumInstructions(full_barcode));
}
