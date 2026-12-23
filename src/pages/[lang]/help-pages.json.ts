/**
 * The pages of the user help in one language, for the apps to search:
 * /en/help-pages.json, /fr/help-pages.json. The README describes the format.
 */
import type { APIRoute, GetStaticPaths } from 'astro';
import { getCollection, render } from 'astro:content';
import config from 'virtual:starlight/user-config';

import { helpPages } from '../../lib/help-pages.ts';

export const getStaticPaths = (() =>
    Object.keys(config.locales ?? {}).map((lang) => ({
        params: { lang },
    }))) satisfies GetStaticPaths;

export const GET: APIRoute = async ({ params, site }) => {
    const lang = params['lang'] ?? 'en';
    if (!site) throw new Error('astro.config.mjs gives no site');

    const entries = await getCollection('docs', ({ id, data }) => {
        return id.startsWith(`${lang}/`) && !data.draft;
    });
    const pages = await Promise.all(
        entries.map(async (entry) => ({
            path: entry.id.slice(lang.length + 1),
            title: entry.data.title,
            description: entry.data.description,
            headings: (await render(entry)).headings,
        })),
    );

    return Response.json({
        version: 1,
        lang,
        pages: helpPages(pages, config.sidebar ?? [], lang, site),
    });
};
