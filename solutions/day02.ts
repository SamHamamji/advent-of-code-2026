// const pattern = "roygbv";
const map = {
    "r": 0,
    "o": 1,
    "y": 2,
    "g": 3,
    "b": 4,
    "v": 5,
}


export function solve(input: string) {
    const program = [...input.trimEnd()] as (keyof typeof map)[];
    let current_char: keyof typeof map = "r";
    let sum = 0;

    for (const char of program) {
        sum += (map[char] - map[current_char] + 6) % 6 || 6;

        current_char = char;
    }

    console.log("Part 1:");
    console.log(sum);

    console.log("Part 2:");
}
