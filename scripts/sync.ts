/**
 * Writes the pages that come from the READMEs of the other repositories
 * (readmes.config.ts), as `*.synced.md` files git ignores.
 *
 *     pnpm sync         released READMEs, from GitHub
 *     pnpm sync:local   READMEs of the clones next to this one
 */
import { mkdir, readdir, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';

import config from '../readmes.config.ts';
import { converter } from './lib/markdown.ts';
import { localDirectory, openSource } from './lib/source.ts';

const DOCS = 'src/content/docs';
const IMAGES = 'public/synced';

const local = localDirectory();
const outputs = new Map<string, string | Buffer>();

for (const [name, repository] of Object.entries(config.repositories)) {
    const url = `https://github.com/${config.organization}/${name}`;
    const source = openSource(
        config.organization,
        name,
        repository.branch,
        local,
    );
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
    console.log(`${name}: ${repository.pages.length} pages`);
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
