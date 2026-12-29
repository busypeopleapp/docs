/**
 * The name search engines show above the site's address: a schema.org WebSite,
 * for a script of type application/ld+json. Google reads it on the home page
 * only; without it, it can show the name of the parent domain.
 */
export function siteName(name: string, site: URL): string {
    return JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name,
        alternateName: ['BusyPeople Documentation', site.host],
        url: new URL('/', site).href,
    }).replaceAll('<', '\\u003c');
}
