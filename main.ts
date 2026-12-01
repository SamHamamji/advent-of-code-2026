import fs from 'fs';

async function runDay(day: number) {
    const dayString = day.toString().padStart(2, '0');
    const input = fs.readFileSync(`inputs/day${dayString}.txt`, 'utf-8');

    const solutionModule: { solve: (input: string) => void } =
        await import(`./solutions/day${dayString}.ts`);

    solutionModule.solve(input);
}

const day = parseInt(process.argv[2]);
runDay(day);
