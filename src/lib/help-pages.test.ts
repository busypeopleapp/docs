import assert from 'node:assert/strict';
import { test } from 'node:test';

import { helpPages, type MenuItem, type SourcePage } from './help-pages.ts';

const site = new URL('https://docs.example.com');
const menu: MenuItem[] = [
    {
        label: 'Projects',
        translations: { fr: 'Projets' },
        items: [{ autogenerate: { directory: 'projects' } }],
    },
    {
        label: 'Apps',
        items: [
            'apps/web',
            {
                label: 'Mobile',
                items: [{ autogenerate: { directory: 'apps/mobile' } }],
            },
        ],
    },
    {
        label: 'Command line',
        items: [
            'cli/install',
            { items: [{ autogenerate: { directory: 'cli/reference' } }] },
        ],
    },
    { label: 'Server', items: ['server/overview'] },
];
const page = (path: string, ...headings: string[]): SourcePage => ({
    path,
    title: path,
    headings: headings.map((text) => ({
        depth: 2,
        slug: text.toLowerCase(),
        text,
    })),
});

test('gives the pages by chapter, in the language', () => {
    const pages = [
        page('apps/mobile/iphone'),
        page('projects/b'),
        page('projects/a'),
    ];
    assert.deepEqual(
        helpPages(pages, menu, 'fr', site).map((p) => [p.chapter, p.url]),
        [
            ['Projets', 'https://docs.example.com/fr/projects/a/'],
            ['Projets', 'https://docs.example.com/fr/projects/b/'],
            ['Apps', 'https://docs.example.com/fr/apps/mobile/iphone/'],
        ],
    );
});

test('leaves out the home page and the technical pages', () => {
    assert.deepEqual(
        helpPages([page('index'), page('server/overview')], menu, 'en', site),
        [],
    );
});

test('leaves out the reference of the commands', () => {
    const pages = ['cli/install', 'cli/reference', 'cli/reference/tasks'];
    assert.deepEqual(
        helpPages(
            pages.map((path) => page(path)),
            menu,
            'en',
            site,
        ).map(({ title }) => title),
        ['cli/install'],
    );
});

test('gives the address of each heading', () => {
    const [found] = helpPages([page('projects/a', 'Été')], menu, 'fr', site);
    assert.deepEqual(found?.headings, [
        {
            text: 'Été',
            url: 'https://docs.example.com/fr/projects/a/#%C3%A9t%C3%A9',
        },
    ]);
});

test('leaves out the headings that many pages have, and the deep ones', () => {
    const pages = ['a', 'b', 'c', 'd'].map((name) =>
        page(`projects/${name}`, 'Example', `Only ${name}`),
    );
    pages[0]?.headings.push({ depth: 4, slug: 'deep', text: 'Deep' });
    assert.deepEqual(
        helpPages(pages, menu, 'en', site).map((p) =>
            p.headings.map(({ text }) => text),
        ),
        [['Only a'], ['Only b'], ['Only c'], ['Only d']],
    );
});

test('counts a heading only in the pages of the list', () => {
    const pages = [
        'projects/a',
        'projects/b',
        'server/a',
        'server/b',
        'cli/reference/tasks',
        'index',
    ].map((path) => page(path, 'Settings'));
    assert.deepEqual(
        helpPages(pages, menu, 'en', site).map((p) =>
            p.headings.map(({ text }) => text),
        ),
        [['Settings'], ['Settings']],
    );
});
