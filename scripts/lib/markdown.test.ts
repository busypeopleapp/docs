import assert from 'node:assert/strict';
import { test } from 'node:test';

import { converter } from './markdown.ts';
import type { Page } from './types.ts';

const URL = 'https://github.com/acme/server';

function convert(
    markdown: string,
    page: Partial<Page> = {},
    other = '# Other\n\n## Setup\n\n## Hidden\n',
) {
    const base = { title: '', description: '', order: 1 };
    const pages: Page[] = [
        { ...base, file: 'cmd/a/README.md', page: 'server/deploy/a', ...page },
        {
            ...base,
            file: 'docs/b/README.md',
            page: 'developers/b',
            omit: ['Hidden'],
        },
    ];
    return converter(
        URL,
        { branch: 'main', editBranch: 'next', ignore: [], pages },
        new Map([
            ['cmd/a/README.md', markdown],
            ['docs/b/README.md', other],
        ]),
    )('cmd/a/README.md');
}

test('removes the title, not the comments of a code block', () => {
    const { markdown } = convert('# a\n\nText\n\n```sh\n# comment\n```\n');
    assert.equal(markdown, 'Text\n\n```sh\n# comment\n```');
});

test('omits a section with its subsections', () => {
    const { markdown } = convert(
        '# a\n\n## Keep\n\n## Drop\n\n### Sub\n\n```\n## x\n```\n\n## Last\n',
        { omit: ['Drop'] },
    );
    assert.equal(markdown, '## Keep\n\n## Last');
});

test('fails on a section to omit that is gone', () => {
    assert.throws(() => convert('# a\n', { omit: ['Gone'] }), /Gone/);
});

test('links to pages of the site, relative to the current one', () => {
    const { markdown } = convert(
        '[b](../../docs/b/README.md#setup), [dir](../../docs/b/)',
    );
    assert.equal(
        markdown,
        '[b](../../../developers/b/#setup), [dir](../../../developers/b/)',
    );
});

test('links to GitHub for other files and omitted sections', () => {
    const { markdown } = convert(
        '[`x`](x.go) and [h](../../docs/b/README.md#hidden)',
    );
    assert.equal(
        markdown,
        `[\`x\`](${URL}/blob/main/cmd/a/x.go) and [h](${URL}/blob/main/docs/b/README.md#hidden)`,
    );
});

test('leaves code, anchors and absolute links alone', () => {
    const text =
        '## Two\n\n`[a](b.md)` [c](https://x.org) [m](mailto:a@b.c) [t](#two)';
    assert.equal(convert(text).markdown, text);
});

test('copies images', () => {
    const { markdown, images } = convert('![d](img/d.png "D")');
    assert.equal(markdown, '![d](/synced/server/cmd/a/img/d.png "D")');
    assert.deepEqual([...images], ['cmd/a/img/d.png']);
});
