/**
 * Compares the translated pages with the English ones. A translation keeps
 * in its frontmatter the fingerprint of the English text it translates
 * (`translationOf`), so a later change of that text makes it outdated.
 *
 *     pnpm translations                        lists them
 *     pnpm translations fr/server/overview     marks one as up to date
 *
 * Run `pnpm sync` first. It never fails on a missing or outdated page:
 * the site shows the English text of the first, and the second as it is.
 */
import { readFile, readdir, writeFile } from 'node:fs/promises';
import path from 'node:path';

import { fingerprint, translationOf, withFingerprint } from './lib/pages.ts';

const DOCS = 'src/content/docs';
const LANGUAGES = ['fr'];

async function pages(language: string): Promise<Map<string, string>> {
    const root = path.join(DOCS, language);
    const files = await readdir(root, { recursive: true });
    return new Map(
        files
            .filter((file) => /\.mdx?$/.test(file))
            .map((file) => [
                file.replace(/(\.synced)?\.mdx?$/, ''),
                path.join(root, file),
            ]),
    );
}

const english = await pages('en');
const marked = process.argv[2]?.replace(/(\.synced)?\.mdx?$/, '');
let found = false;

for (const language of LANGUAGES) {
    const translated = await pages(language);
    const states: Record<string, string[]> = {
        'not translated': [],
        outdated: [],
        'without an English page': [...translated.keys()].filter(
            (page) => !english.has(page),
        ),
    };
    for (const [page, file] of english) {
        const translation = translated.get(page);
        if (translation === undefined) {
            states['not translated']?.push(page);
            continue;
        }
        const current = fingerprint(await readFile(file, 'utf8'));
        const text = await readFile(translation, 'utf8');
        if (marked === `${language}/${page}`) {
            await writeFile(translation, withFingerprint(text, current));
            found = true;
        } else if (translationOf(text) !== current) {
            states['outdated']?.push(page);
        }
    }
    if (marked !== undefined) continue;
    console.log(`${language}: ${translated.size} of ${english.size} pages`);
    for (const [state, list] of Object.entries(states)) {
        for (const page of list.sort()) console.log(`  ${state}: ${page}`);
    }
}

if (marked !== undefined && !found) {
    console.error(`${marked}: no such translation`);
    process.exitCode = 1;
}
