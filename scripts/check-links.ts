/**
 * Fails when a link or an image of the built site leads to a page, a file or
 * an anchor that doesn't exist. Links to other sites are not requested.
 */
import { existsSync } from 'node:fs';
import { readFile, readdir } from 'node:fs/promises';
import path from 'node:path';

const DIST = 'dist';
const ORIGIN = 'https://site.invalid';

const files = (await readdir(DIST, { recursive: true })).filter((file) =>
    file.endsWith('.html'),
);
const html = new Map(
    await Promise.all(
        files.map(
            async (file) =>
                [file, await readFile(path.join(DIST, file), 'utf8')] as const,
        ),
    ),
);
const ids = new Map(
    [...html].map(([file, text]) => [
        file,
        new Set([...text.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1])),
    ]),
);

const errors = new Set<string>();
let count = 0;
for (const [file, text] of html) {
    // The 404 page is served at any address.
    if (file === '404.html') continue;
    const page = `${ORIGIN}/${file.replace(/index\.html$/, '')}`;
    for (const [, name, value] of text.matchAll(
        /<(?:a|img|link|script)\s[^>]*?\b(href|src)="([^"]*)"/g,
    )) {
        if (name === undefined || value === undefined) continue;
        const url = new URL(value.replaceAll('&amp;', '&'), page);
        if (url.origin !== ORIGIN) continue;
        count++;
        const target = decodeURIComponent(url.pathname).slice(1);
        const found = /(^|\/)$/.test(target) ? `${target}index.html` : target;
        const anchor = decodeURIComponent(url.hash.slice(1));
        if (!existsSync(path.join(DIST, found))) {
            errors.add(`${file}: ${value}: no such page`);
        } else if (anchor && ids.get(found)?.has(anchor) === false) {
            errors.add(`${file}: ${value}: no such anchor`);
        }
    }
}

for (const error of errors) console.error(error);
console.log(
    `${count} internal links in ${html.size} pages, ${errors.size} broken`,
);
if (errors.size > 0) process.exitCode = 1;
