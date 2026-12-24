/** A flag, or a subcommand: its names, and what it does. */
export interface HelpLine {
    names: string;
    text: string;
}

/** What `bp <command> --help` prints, in any language. */
export interface CommandHelp {
    /** The whole command, such as `bp tasks list`. */
    name: string;
    aliases: string[];
    /** What it does, in one line. */
    summary: string;
    usage: string;
    description: string;
    commands: HelpLine[];
    flags: HelpLine[];
    globalFlags: HelpLine[];
}

/** A command, with the ones under it. */
export interface Command extends CommandHelp {
    children: Command[];
}

/** The words around the help of bp. */
export interface Words {
    aliases: (list: string) => string;
    command: string;
    does: string;
    flag: string;
    flags: string;
}

/** `null` for the link to this site, that its pages leave out. */
const HEADINGS: Record<string, keyof CommandHelp | null> = {
    'NAME:': 'name',
    'USAGE:': 'usage',
    'DESCRIPTION:': 'description',
    'COMMANDS:': 'commands',
    'OPTIONS:': 'flags',
    'GLOBAL OPTIONS:': 'globalFlags',
    'NOM :': 'name',
    'UTILISATION :': 'usage',
    'COMMANDES :': 'commands',
    'OPTIONS :': 'flags',
    'OPTIONS GLOBALES :': 'globalFlags',
    'DESCRIPTION :': 'description',
    'MORE HELP:': null,
    "PLUS D'AIDE :": null,
};

/** The lines of a section in two columns, `--help` left out. */
function columns(text: string): HelpLine[] {
    return text
        .split('\n')
        .filter((line) => line.trim() !== '')
        .map((line) => {
            const [names = '', ...rest] = line.trim().split(/ {2,}/);
            return { names, text: rest.join(' ') };
        })
        .filter(({ names }) => !names.startsWith('--help'));
}

/**
 * Reads what `bp <command> --help` prints. A heading it doesn't know is an
 * error: a part of the help would go missing.
 *
 * @param aliases - The other names of the command: its parent lists them.
 */
export function parseHelp(output: string, aliases: string[] = []): CommandHelp {
    const sections = new Map<keyof CommandHelp, string[]>();
    let current: string[] | undefined;
    for (const line of output.split('\n')) {
        if (/^\S/.test(line)) {
            const section = HEADINGS[line.trim()];
            if (section === undefined)
                throw new Error(`unknown heading of bp: ${line}`);
            current = [];
            if (section) sections.set(section, current);
        } else {
            current?.push(line.replace(/^ {3}/, ''));
        }
    }
    const text = (section: keyof CommandHelp) =>
        (sections.get(section) ?? []).join('\n').trimEnd();
    const [name = '', ...summary] = text('name').split(' - ');
    if (!name.startsWith('bp')) throw new Error('not the help of bp');

    return {
        name,
        aliases,
        summary: summary.join(' - '),
        usage: text('usage'),
        description: text('description'),
        commands: columns(text('commands')),
        flags: columns(text('flags')),
        globalFlags: columns(text('globalFlags')),
    };
}

/** Whether words are the start of a command: names, or their aliases. */
export type IsCommand = (words: string[]) => boolean;

/** The apostrophes of the site, for the straight ones of a terminal. */
export function curly(text: string): string {
    return text.replace(/(?<=\p{L})'(?=\p{L})/gu, '’');
}

/** Shows the commands and the flags of a text as code, and escapes the rest. */
export function markdown(text: string, isCommand: IsCommand): string {
    const codes: string[] = [];
    const code = (value: string) => `\u0000${codes.push(value) - 1}\u0000`;
    return curly(text)
        .replace(/\bbp(?: [a-z0-9][a-z0-9-]*)+/g, (words) => {
            const [bp = '', ...rest] = words.split(' ');
            let count = 0;
            while (count < rest.length && isCommand(rest.slice(0, count + 1))) {
                count++;
            }
            if (count === 0) return words;
            const tail = rest.slice(count).map((word) => ` ${word}`);
            return (
                code([bp, ...rest.slice(0, count)].join(' ')) + tail.join('')
            );
        })
        .replace(/(?<![\w-])(?:--[a-z][a-z-]*(?:=\w+)?|-[a-zA-Z]\b)/g, code)
        .replace(/\[(\$[A-Z0-9_]+(?:, \$[A-Z0-9_]+)*)\]/g, (_, name: string) =>
            code(`[${name}]`),
        )
        .replace(/\$[A-Z][A-Z0-9_]*|\b[A-Z][A-Z0-9]*(?:_[A-Z0-9]+)+\b/g, code)
        .replace(/[\\`*[\]<|]|(?<!\w)_|_(?!\w)/g, '\\$&')
        .replace(
            /\u0000(\d+)\u0000/g,
            (_, index: string) => `\`${codes[Number(index)] ?? ''}\``,
        );
}

/** A description: its paragraphs, and its indented lines as a block of code. */
function paragraphs(text: string, isCommand: IsCommand): string {
    return text
        .split(/\n{2,}/)
        .map((block) => {
            const lines = block.split('\n');
            if (!lines.every((line) => line.startsWith('  '))) {
                return markdown(block, isCommand);
            }
            const kind = lines.every((line) => /^ +bp /.test(line))
                ? 'sh'
                : 'text';
            return `\`\`\`${kind}\n${block.replace(/^ {2}/gm, '')}\n\`\`\``;
        })
        .join('\n\n');
}

export function flagTable(
    flags: HelpLine[],
    words: Words,
    isCommand: IsCommand,
): string {
    return [
        `| ${words.flag} | ${words.does} |`,
        '| --- | --- |',
        ...flags.map(
            ({ names, text }) =>
                `| \`${names.replaceAll('|', '\\|')}\` | ${markdown(text, isCommand)} |`,
        ),
    ].join('\n');
}

/** What a command does, how to type it, and its flags. */
function body(command: Command, words: Words, isCommand: IsCommand): string {
    const parts = [`${markdown(command.summary, isCommand)}.`];
    if (command.aliases.length > 0) {
        const parent = command.name.split(' ').slice(0, -1).join(' ');
        const list = command.aliases.map((alias) => `\`${parent} ${alias}\``);
        parts.push(words.aliases(list.join(', ')));
    }
    // A command that only holds others isn't typed alone.
    if (command.children.length === 0 || command.flags.length > 0) {
        parts.push(`\`\`\`sh\n${command.usage}\n\`\`\``);
    }
    if (command.description !== '') {
        parts.push(paragraphs(command.description, isCommand));
    }
    if (command.flags.length > 0) {
        parts.push(flagTable(command.flags, words, isCommand));
    }
    return parts.join('\n\n');
}

function descendants(command: Command): Command[] {
    return command.children.flatMap((child) => [child, ...descendants(child)]);
}

/** The text of the page of a command: itself, then the ones under it. */
export function commandPage(
    command: Command,
    words: Words,
    isCommand: IsCommand,
): string {
    const all = descendants(command);
    const parts = [body(command, words, isCommand)];
    if (all.length > 0) {
        parts.push(
            [
                `| ${words.command} | ${words.does} |`,
                '| --- | --- |',
                ...all.map(
                    ({ name, summary }) =>
                        `| [\`${name}\`](#${name.replaceAll(' ', '-')}) | ${markdown(summary, isCommand)} |`,
                ),
            ].join('\n'),
        );
    }
    for (const child of all) {
        parts.push(`## ${child.name}`, body(child, words, isCommand));
    }
    return parts.join('\n\n');
}
