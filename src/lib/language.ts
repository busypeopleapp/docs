/** Where the language chosen in the menu is kept, in localStorage. */
const KEY = 'docs-language';

/**
 * The language to open the site in: the one chosen before, else the first of
 * the browser's that the site has, else the first of the site.
 *
 * @param available - The languages of the site, such as `['en', 'fr']`.
 * @param chosen - The language kept, if any.
 * @param wanted - Those of the browser, by preference, such as `fr-CA`.
 */
export function pickLanguage(
    available: string[],
    chosen: string | null,
    wanted: readonly string[],
): string | undefined {
    const known = [
        chosen ?? '',
        ...wanted.map((tag) => tag.toLowerCase().split('-')[0] ?? ''),
    ];
    return known.find((lang) => available.includes(lang)) ?? available[0];
}

/** The language kept; none when the browser refuses its storage. */
export function chosenLanguage(): string | null {
    try {
        return localStorage.getItem(KEY);
    } catch {
        return null;
    }
}

/** Keeps the language chosen, when the browser allows it. */
export function keepLanguage(lang: string): void {
    try {
        localStorage.setItem(KEY, lang);
    } catch {
        // The site works without it: the language is found again next time.
    }
}
