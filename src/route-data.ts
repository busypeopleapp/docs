// Adds the site's name for search engines to the home page of each language:
// `/` sends there, and Google may read the page it ends on.
import { defineRouteMiddleware } from '@astrojs/starlight/route-data';

import { siteName } from './lib/site-name.ts';

export const onRequest = defineRouteMiddleware(({ locals, site, url }) => {
    const { head, locale, siteTitle } = locals.starlightRoute;
    if (!site || url.pathname !== `/${locale}/`) return;
    head.push({
        tag: 'script',
        attrs: { type: 'application/ld+json' },
        content: siteName(siteTitle, site),
    });
});
