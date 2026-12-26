import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';

// public/install.sh writes the files the install page shows: a change of one
// goes in the other.
const script = await readFile('public/install.sh', 'utf8');

/** The text the script writes, between `<<EOF_NAME` and `EOF_NAME`. */
function written(name: string): string {
    const text = new RegExp(
        `<<'?EOF_${name}'?\\n([\\s\\S]*?)\\nEOF_${name}\\n`,
    ).exec(script)?.[1];
    assert.ok(text, `install.sh writes no ${name}`);
    return text;
}

/** The first code block of a page with this title. */
async function shown(language: string, title: string): Promise<string> {
    const page = await readFile(
        `src/content/docs/${language}/server/deploy/install.mdx`,
        'utf8',
    );
    const block = page.split(`title="${title}"\n`)[1]?.split('\n```')[0];
    assert.ok(block, `${language}: no block ${title}`);
    return block;
}

/** The lines without the comments, which each language has its own of. */
const code = (text: string) =>
    text.split('\n').filter((line) => !/^\s*#/.test(line));

/** The names of the variables of a .env file. */
const names = (text: string) => code(text).map((line) => line.split('=')[0]);

for (const language of ['en', 'fr']) {
    test(`install.sh writes the files of the ${language} page`, async () => {
        assert.deepEqual(
            code(written('COMPOSE')),
            code(await shown(language, 'compose.yaml')),
        );
        assert.deepEqual(
            code(written('CADDYFILE')),
            code(await shown(language, 'Caddyfile')),
        );
        assert.deepEqual(
            names(written('ENV')),
            names(await shown(language, '.env')),
        );
    });
}
