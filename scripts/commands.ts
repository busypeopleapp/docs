/**
 * Writes the reference of bp, the command line app, in each language, from
 * what `bp --help` says of its commands (src/content/docs/<language>/cli/reference).
 *
 *     pnpm commands                 with the bp installed here
 *     pnpm commands ../cli/dist/bp  with another one
 *
 * Run it when a new version of bp comes out, with that version.
 */
import { execFile } from 'node:child_process';
import { mkdir, mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { promisify } from 'node:util';

import { format, resolveConfig } from 'prettier';

import {
    commandPage,
    curly,
    flagTable,
    markdown,
    parseHelp,
    type Command,
    type Words,
} from './lib/bp-help.ts';
import { fingerprint, withFingerprint } from './lib/pages.ts';

const DOCS = 'src/content/docs';
const FOLDER = 'cli/reference';

interface Texts extends Words {
    title: string;
    description: string;
    intro: string;
    globalFlags: string;
    globalFlagsIntro: string;
}

// English first: the translations keep the fingerprint of its pages.
const LANGUAGES: Record<string, Texts> = {
    en: {
        title: 'All the commands',
        description:
            'Every command of bp, the BusyPeople command line app, and the flags they all take.',
        intro: 'Every command of `bp`, with a page for each: how to type it, and its flags. `bp <command> --help` says the same in your terminal, for the version you have.',
        aliases: (list) => `Shorter: ${list}.`,
        command: 'Command',
        does: 'Does',
        flag: 'Flag',
        flags: 'Flags',
        globalFlags: 'Flags of every command',
        globalFlagsIntro:
            'A variable between brackets, such as `[$BP_WORKSPACE]`, gives the flag its value when you don’t type it.',
    },
    fr: {
        title: 'Toutes les commandes',
        description:
            'Toutes les commandes de bp, l’application de BusyPeople en ligne de commande, et les options qu’elles acceptent toutes.',
        intro: 'Toutes les commandes de `bp`, avec une page pour chacune : comment la taper, et ses options. `bp <commande> --help` dit la même chose dans votre terminal, pour la version que vous avez.',
        aliases: (list) => `En plus court : ${list}.`,
        command: 'Commande',
        does: 'Rôle',
        flag: 'Option',
        flags: 'Options',
        globalFlags: 'Options de toutes les commandes',
        globalFlagsIntro:
            'Une variable entre crochets, comme `[$BP_WORKSPACE]`, donne sa valeur à l’option quand vous ne la tapez pas.',
    },
};

const run = promisify(execFile);
const bp = process.argv[2] ?? 'bp';
/** How many bp run at once: it has hundreds of commands. */
const AT_ONCE = 8;
let free = AT_ONCE;
const waiting: (() => void)[] = [];

/** Runs bp once a place is free. */
async function help(args: string[]): Promise<string> {
    if (free > 0) free--;
    else await new Promise<void>((resolve) => waiting.push(resolve));
    try {
        return (await run(bp, args)).stdout;
    } finally {
        const next = waiting.shift();
        if (next) next();
        else free++;
    }
}

// An empty folder: the preferences and the aliases of this computer stay out.
const config = await mkdtemp(path.join(tmpdir(), 'bp-help-'));

async function read(
    language: string,
    words: string[],
    aliases: string[] = [],
): Promise<Command> {
    const output = await help([
        '--config-dir',
        config,
        '--lang',
        language,
        ...words,
        '--help',
    ]);
    const command = parseHelp(output, aliases);
    const children = await Promise.all(
        command.commands.map(({ names }) => {
            const [name = '', ...others] = names.split(', ');
            return read(language, [...words, name], others);
        }),
    );
    return { ...command, children };
}

function page(title: string, description: string, order: number, text: string) {
    // JSON strings are valid YAML.
    const frontmatter = [
        '# Written by `pnpm commands` from the help of bp: don’t edit it.',
        `title: ${JSON.stringify(title)}`,
        `description: ${JSON.stringify(description)}`,
        'editUrl: false',
        `sidebar: { order: ${order} }`,
    ].join('\n');
    return `---\n${frontmatter}\n---\n\n${text}\n`;
}

const outputs = new Map<string, string>();
const english = new Map<string, string>();
const style = await resolveConfig('page.md', { editorconfig: true });

try {
    const roots = await Promise.all(
        Object.keys(LANGUAGES).map(
            async (language) => [language, await read(language, [])] as const,
        ),
    );
    for (const [language, root] of roots) {
        const words = LANGUAGES[language];
        if (!words) continue;
        const isCommand = (names: string[]) => {
            let command: Command | undefined = root;
            for (const name of names) {
                command = command?.children.find(
                    (child) =>
                        child.name.endsWith(` ${name}`) ||
                        child.aliases.includes(name),
                );
            }
            return command !== undefined;
        };
        const pages = new Map(
            root.children.map((command, index) => [
                command.name.replace('bp ', ''),
                page(
                    command.name,
                    `${curly(command.summary)}.`,
                    index + 2,
                    commandPage(command, words, isCommand),
                ),
            ]),
        );
        const list = root.children.map(({ name, aliases, summary }) => {
            const short = aliases.map((alias) => `, \`${alias}\``).join('');
            const link = `[\`${name}\`](./${name.replace('bp ', '')}/)`;
            return `| ${link}${short} | ${markdown(summary, isCommand)} |`;
        });
        pages.set(
            'index',
            page(
                words.title,
                words.description,
                1,
                [
                    words.intro,
                    [
                        `| ${words.command} | ${words.does} |`,
                        '| --- | --- |',
                        ...list,
                    ].join('\n'),
                    `## ${words.globalFlags}`,
                    words.globalFlagsIntro,
                    flagTable(
                        root.flags.concat(root.globalFlags),
                        words,
                        isCommand,
                    ),
                ].join('\n\n'),
            ),
        );
        for (const [name, text] of pages) {
            let formatted = await format(text, {
                ...style,
                parser: 'markdown',
            });
            const print = fingerprint(formatted);
            const original = english.get(name);
            if (language === 'en') english.set(name, print);
            else if (original === undefined) {
                throw new Error(`${name}: no such command in English`);
            } else formatted = withFingerprint(formatted, original);
            outputs.set(
                path.join(DOCS, language, FOLDER, `${name}.md`),
                formatted,
            );
        }
        console.log(`${language}: ${pages.size} pages`);
    }
} finally {
    await rm(config, { recursive: true, force: true });
}

// Everything was read: only now replace the previous pages.
for (const language of Object.keys(LANGUAGES)) {
    const folder = path.join(DOCS, language, FOLDER);
    await rm(folder, { recursive: true, force: true });
    await mkdir(folder, { recursive: true });
}
for (const [file, text] of outputs) await writeFile(file, text);
