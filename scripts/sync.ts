/**
 * Writes the pages that come from the READMEs of the other repositories
 * (readmes.config.ts), as `*.synced.md` files git ignores.
 *
 *     pnpm sync         from GitHub, at the commits of readmes.lock.json
 *     pnpm sync:update  the same, moved first to the latest released READMEs
 *     pnpm sync:local   READMEs of the clones next to this one
 */
import { mkdir, readFile, readdir, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { parseArgs } from 'node:util';

import config from '../readmes.config.ts';
import { converter } from './lib/markdown.ts';
import { latestCommit, openSource } from './lib/source.ts';

const DOCS = 'src/content/docs';
const IMAGES = 'public/synced';

const LOCK = 'readmes.lock.json';

const {
    values: { local, update },
} = parseArgs({
    options: { local: { type: 'string' }, update: { type: 'boolean' } },
});

// The commit each repository is read at: the same site is built each time from
// the same commit of this one.
const commits: Record<string, string> = JSON.parse(
    await readFile(LOCK, 'utf8'),
) as Record<string, string>;
if (update) {
    for (const [name, { branch }] of Object.entries(config.repositories)) {
        commits[name] = await latestCommit(config.organization, name, branch);
    }
}

const outputs = new Map<string, string | Buffer>();

for (const [name, repository] of Object.entries(config.repositories)) {
    const url = `https://github.com/${config.organization}/${name}`;
    const commit = commits[name];
    if (!commit && local === undefined) {
        throw new Error(`${LOCK} lacks ${name}: run pnpm sync:update`);
    }
    const source = openSource(config.organization, name, commit ?? '', local);
    const files = new Map(
        await Promise.all(
            repository.pages.map(
                async ({ file }) =>
                    [file, (await source.read(file)).toString('utf8')] as const,
            ),
        ),
    );
    const convert = converter(url, repository, files);
    for (const page of repository.pages) {
        const { markdown, images } = convert(page.file);
        // JSON strings are valid YAML.
        const frontmatter = [
            `title: ${JSON.stringify(page.title)}`,
            `description: ${JSON.stringify(page.description)}`,
            `editUrl: ${url}/edit/${repository.editBranch}/${page.file}`,
            `sidebar: { order: ${page.order} }`,
        ].join('\n');
        outputs.set(
            path.join(DOCS, 'en', `${page.page}.synced.md`),
            `---\n${frontmatter}\n---\n\n${markdown}\n`,
        );
        for (const image of images) {
            outputs.set(
                path.join(IMAGES, name, image),
                await source.read(image),
            );
        }
    }
    console.log(
        `${name}: ${repository.pages.length} pages, ${local === undefined ? commit?.slice(0, 7) : 'local clone'}`,
    );
}

// Everything was read: only now replace the previous pages.
for (const file of await readdir(DOCS, { recursive: true })) {
    if (file.endsWith('.synced.md')) await rm(path.join(DOCS, file));
}
await rm(IMAGES, { recursive: true, force: true });
for (const [file, content] of outputs) {
    await mkdir(path.dirname(file), { recursive: true });
    await writeFile(file, content);
}
if (update) await writeFile(LOCK, `${JSON.stringify(commits, null, 4)}\n`);
