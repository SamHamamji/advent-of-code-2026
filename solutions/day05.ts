abstract class Command {
    abstract apply(x: number): number;

    static setupCommand(text: string): Command {
        text = text.trim().replaceAll("[", "").replaceAll("]", "");

        if (text == "bksp") {
            return new BackspaceCommand();
        } else if (text == "oct") {
            return new OctalCommand();
        } else if (text.includes("->")) {
            const matches = text.split("->").map(Number);
            return new ReplaceCommand(matches[0], matches[1])
        } else if (text.startsWith("/")) {
            return new DivideCommand(Number(text.slice(1)));
        } else if (text.startsWith("*")) {
            return new MultiplyCommand(Number(text.slice(1)));
        } else {
            return new TypeCommand(Number(text));
        }
    }
}

class TypeCommand extends Command {
    protected num: number;

    constructor(num: number) {
        super();

        this.num = num;
    }

    apply(x: number): number {
        return x * 10 + this.num;
    }
}

class MultiplyCommand extends Command {
    protected num: number;

    constructor(num: number) {
        super();

        this.num = num;
    }

    apply(x: number): number {
        return x * this.num;
    }
}

class DivideCommand extends Command {
    protected num: number;

    constructor(num: number) {
        super();

        this.num = num;
    }

    apply(x: number): number {
        return Math.floor(x / this.num);
    }
}

class ReplaceCommand extends Command {
    protected from: string;
    protected to: string;

    constructor(from: number, to: number) {
        super();

        this.from = from.toString();
        this.to = to.toString();
    }

    apply(x: number): number {
        return Number(x.toString().replaceAll(this.from, this.to));
    }
}

class OctalCommand extends Command {
    constructor() {
        super();
    }

    apply(x: number): number {
        let octal = 0;
        let base = 0;
        while (x != 0) {
            octal = (x % 8) * 10 ** base + octal;

            x = Math.floor(x / 8)
            base++;
        }

        return octal;
    }
}

class BackspaceCommand extends DivideCommand {
    constructor() {
        super(10);
    }
}

function getReachableValuesPart1(commands: Command[]) {
    const command_num = 3;
    let previous_values: number[] = [0];
    const value_set = new Set<number>([0]);

    for (let i = 0; i < command_num; i++) {
        const new_values: number[] = [];
        for (const previous_value of previous_values) {
            for (const command of commands) {
                const new_value = command.apply(previous_value);
                if (!value_set.has(new_value)) {
                    value_set.add(new_value);
                    new_values.push(new_value);
                }
            }
        }

        previous_values = new_values;
    }

    return value_set;
}

function getReachableValuesPart2(commands: Command[]) {
    let value_queue: number[] = [0];
    const value_set = new Set<number>([0]);

    while (value_queue.length != 0) {
        const previous_value = value_queue.pop()!;

        for (const command of commands) {
            const new_value = command.apply(previous_value);

            if (!value_set.has(new_value) && new_value < 10000) {
                value_set.add(new_value);
                value_queue.push(new_value);
            }
        }
    }

    return value_set;
}

export function solve(input: string) {
    const matches = input.trim().match(/\[([^\[\]])*\]\s*/g);
    if (matches == null) {
        throw Error("InvalidInput");
    }

    const commands = matches.map(Command.setupCommand);

    const value_set_1 = getReachableValuesPart1(commands);

    console.log("Part 1:");
    console.log(value_set_1.values().reduce((acc, x) => acc + x, 0));

    const value_set_2 = getReachableValuesPart2(commands);

    console.log("Part 2:");
    console.log(value_set_2.values().reduce((acc, x) => acc + x, 0));
}
