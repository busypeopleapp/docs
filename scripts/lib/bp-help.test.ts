import assert from 'node:assert/strict';
import { test } from 'node:test';

import { commandPage, markdown, parseHelp, type Words } from './bp-help.ts';

const HELP = `NOM :
   bp tasks list - Lister les tâches d'un projet

UTILISATION :
   bp tasks list [options]

DESCRIPTION :
   Les ouvertes, sauf avec --archived.

     bp t ls -a me

OPTIONS :
   --assignee, -a <membre>  celles de ce membre : catégorie|valeur
   --archived               montre les archivées
   --help, -h               affiche l'aide

OPTIONS GLOBALES :
   --json  sortie JSON

PLUS D'AIDE :
   Guides et exemples : https://docs.example.com/fr/
`;

const words: Words = {
    aliases: (list) => `En plus court : ${list}.`,
    command: 'Commande',
    does: 'Rôle',
    flag: 'Option',
    flags: 'Options',
};

/** `bp tasks` and `bp tasks list` are the only commands. */
const isCommand = (names: string[]) =>
    ['tasks', 'tasks list'].includes(names.join(' '));

test('reads the help of a command', () => {
    const help = parseHelp(HELP, ['ls']);
    assert.equal(help.name, 'bp tasks list');
    assert.equal(help.summary, "Lister les tâches d'un projet");
    assert.equal(help.usage, 'bp tasks list [options]');
    assert.deepEqual(
        help.flags.map(({ names }) => names),
        ['--assignee, -a <membre>', '--archived'],
    );
    assert.deepEqual(help.globalFlags, [
        { names: '--json', text: 'sortie JSON' },
    ]);
});

test('refuses a heading it does not know', () => {
    assert.throws(() => parseHelp('NOMBRE:\n   bp\n'), /unknown heading/);
});

test('shows commands, flags and variables as code, and escapes the rest', () => {
    assert.equal(
        markdown('bp tasks list lists them, bp reads -e [$BP_X]', isCommand),
        '`bp tasks list` lists them, bp reads `-e` `[$BP_X]`',
    );
    assert.equal(
        markdown("l'id <x> de a|b, due_date, *", isCommand),
        'l’id \\<x> de a\\|b, due_date, \\*',
    );
});

test('writes the page of a command', () => {
    const page = commandPage(
        { ...parseHelp(HELP, ['ls']), children: [] },
        words,
        isCommand,
    );
    assert.match(page, /^Lister les tâches d’un projet\.\n/);
    assert.match(page, /En plus court : `bp tasks ls`\./);
    assert.match(page, /```sh\nbp t ls -a me\n```/);
    assert.match(
        page,
        /\| `--assignee, -a <membre>` \| .*catégorie\\\|valeur \|/,
    );
    assert.doesNotMatch(page, /--help|--json/);
});
