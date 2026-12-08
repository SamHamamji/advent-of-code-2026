function triangularNumIndex(n: number) {
    return (Math.sqrt(8 * n + 1) - 1) / 2;
}

function getPreviousIndex(seed_len: number, n: number) {
    const i = Math.floor(triangularNumIndex(n - seed_len));
    const triangular_num = i * (i + 1) / 2;
    const k = n - seed_len - triangular_num;

    return 2 * i - k;
}

function getCharacter(seed: string, n: number) {
    if (n < seed.length) {
        return seed[n];
    }

    return getCharacter(seed, getPreviousIndex(seed.length, n));
}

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

    const offset = 100000000000000;
    let result = "";
    for (let i = pwd_start + offset; i < pwd_start + offset + pwd_length; i++) {
        result += getCharacter(seed, i);
    }

    console.log("Part 2:");
    console.log(result);
}
