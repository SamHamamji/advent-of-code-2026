export function solve(input: string) {
    const [seed, pwd_start_str, pwd_length_str] =
        input.split("\n").map(line => line.split(" ").at(-1)!);

    const pwd_start = Number(pwd_start_str) - 1;
    const pwd_length = Number(pwd_length_str);

    let text = seed.split("");
    let i = 0;
    while (text.length < pwd_start + pwd_length) {
        text.push(...text.slice(i, 2 * i + 1).toReversed());
        i++;
    }

    console.log("Part 1:");
    console.log(text.slice(pwd_start, pwd_start + pwd_length).join(""));

    console.log("Part 2:");
}
