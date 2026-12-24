/** An entry of the menu, as astro.config.mjs writes it. */
export type MenuItem =
    | string
    | {
          label?: string | undefined;
          translations?: Record<string, string> | undefined;
          items?: MenuItem[] | undefined;
          autogenerate?: { directory: string } | undefined;
          slug?: string | undefined;
      };

/** A page of the site, in one language. */
export interface SourcePage {
    /** Its address without the language, such as `projects/create-a-task`. */
    path: string;
    title: string;
    description?: string | undefined;
    headings: { depth: number; slug: string; text: string }[];
}

/** A page in the list the apps search. */
export interface HelpPage {
    title: string;
    description: string;
    chapter: string;
    url: string;
    headings: { text: string; url: string }[];
}

/** For the people who host or develop BusyPeople, not those who use it. */
const technical = new Set(['server', 'developers']);

/** The help of each command of bp: too many pages, for a search in the apps. */
const COMMANDS = 'cli/reference';

/** From this many pages of the list on, a heading such as "An example" tells nothing. */
const COMMON_HEADING = 4;

/** The folders an entry of the menu shows pages of. */
function foldersOf(item: MenuItem): string[] {
    if (typeof item === 'string') return [item.split('/')[0] ?? ''];
    if (item.items) return item.items.flatMap(foldersOf);
    const path = item.autogenerate?.directory ?? item.slug;
    return path === undefined ? [] : foldersOf(path);
}

/**
 * The pages of the user help, in the order of the menu's chapters, then of
 * their addresses.
 *
 * @param pages - The pages written in the language.
 * @param menu - The menu of the site: its chapters.
 * @param lang - The language, such as `fr`.
 * @param site - The public address of the site.
 */
export function helpPages(
    pages: SourcePage[],
    menu: MenuItem[],
    lang: string,
    site: URL,
): HelpPage[] {
    const listed = menu.flatMap((chapter) => {
        if (typeof chapter === 'string') return [];
        const folders = new Set(foldersOf(chapter));
        const name = chapter.translations?.[lang] ?? chapter.label ?? '';

        return pages
            .filter(({ path }) => {
                const folder = path.split('/')[0] ?? '';
                return (
                    folders.has(folder) &&
                    !technical.has(folder) &&
                    path !== COMMANDS &&
                    !path.startsWith(`${COMMANDS}/`)
                );
            })
            .sort((a, b) => (a.path < b.path ? -1 : 1))
            .map((page) => ({ ...page, chapter: name }));
    });

    // Only in the pages of the list: the others must not hide a heading.
    const used = new Map<string, number>();
    for (const { headings } of listed) {
        for (const text of new Set(headings.map((heading) => heading.text))) {
            used.set(text, (used.get(text) ?? 0) + 1);
        }
    }

    return listed.map(({ path, title, description, chapter, headings }) => {
        const url = new URL(`/${lang}/${path}/`, site).href;
        return {
            title,
            description: description ?? '',
            chapter,
            url,
            headings: headings
                .filter(
                    ({ depth, text }) =>
                        (depth === 2 || depth === 3) &&
                        (used.get(text) ?? 0) < COMMON_HEADING,
                )
                .map(({ slug, text }) => ({
                    text,
                    url: new URL(`#${slug}`, url).href,
                })),
        };
    });
}
