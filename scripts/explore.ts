/**
 * Compares the Markdown files of the other repositories with
 * readmes.config.ts: fails on a page whose file is gone, and lists the files
 * that are neither a page nor ignored, to be sorted.
 *
 *     pnpm explore         on GitHub
 *     pnpm explore:local   in the clones next to this one
 */
import path from 'node:path';

import config from '../readmes.config.ts';
import { localDirectory, openSource } from './lib/source.ts';

/** Files every repository has, which are never pages. */
const COMMON = [
    '**/.*/**',
    '**/LICENSE.md',
    'AGENTS.md',
    'CHANGELOG.md',
    'CLAUDE.md',
    'CODE_OF_CONDUCT.md',
    'CONTRIBUTING.md',
    'SECURITY.md',
    'configs/**',
    'skills/**',
];

const local = localDirectory();
let missing = 0;

for (const [name, repository] of Object.entries(config.repositories)) {
    const source = openSource(
        config.organization,
        name,
        repository.branch,
        local,
    );
    const files = new Set(await source.list());
    const pages = new Set(repository.pages.map(({ file }) => file));
    const ignored = [...COMMON, ...repository.ignore];

    const gone = [...pages].filter((file) => !files.has(file));
    const unsorted = [...files].filter(
        (file) =>
            /\.mdx?$/i.test(file) &&
            !pages.has(file) &&
            !ignored.some((glob) => path.posix.matchesGlob(file, glob)),
    );
    missing += gone.length;

    console.log(
        `${name}: ${pages.size} pages, ${gone.length} gone, ${unsorted.length} to sort`,
    );
    for (const file of gone) console.log(`  gone     ${file}`);
    for (const file of unsorted) console.log(`  to sort  ${file}`);
}

if (missing > 0) process.exitCode = 1;
