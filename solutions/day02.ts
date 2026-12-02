const map = {
    "o": 1,
    "y": 2,
    "g": 3,
    "b": 4,
    "v": 5,
    "r": 6,
}

function getDistance(program: (keyof typeof map)[]) {
    let current_char: keyof typeof map = "r";
    let sum = 0;

    for (const char of program) {
        sum += (map[char] - map[current_char] + 6) % 6 || 6;

        current_char = char;
    }

    return sum;
}

export function solve(input: string) {
    const program = [...input.trimEnd()] as (keyof typeof map)[];

    console.log("Part 1:");
    console.log(getDistance(program));

    console.log("Part 2:");
    const sorted_program = [...program].sort((a, b) => map[b] - map[a]);
    console.log(getDistance(sorted_program))
}
