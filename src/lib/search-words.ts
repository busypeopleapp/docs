// Words so common that they match every page: searched along with the others,
// they decide which sections show up. "in", "on", "out" and "off" aren't here:
// they tell "sign in" from "sign out".
const smallWords: Record<string, Set<string>> = {
    en: new Set(
        'a an and are as at be by can do does for from how i is it my of or that the this to what with you your'.split(
            ' ',
        ),
    ),
    fr: new Set(
        'à au aux avec ce ces cet cette comment dans de des du elle en est et il je la le les leur leurs ma mes mon ne nos notre nous on ou par pas pour que quel quelle qui sa se ses son sont sur ta tes ton tu un une vos votre vous y'.split(
            ' ',
        ),
    ),
};

/**
 * What to search for a query: its words without the small ones. A query
 * between quotes, which asks for these exact words, stays as it is; so does
 * one with small words only. "d'ensemble" stays whole: the index has it as
 * one word.
 *
 * @param query - What the reader typed.
 * @param lang - The language of the page, such as `fr`.
 */
export function searchWords(query: string, lang: string): string {
    const small = smallWords[lang.slice(0, 2)];
    if (!small || query.includes('"')) return query;

    const words = query
        .split(/\s+/)
        .filter((word) => word && !small.has(word.toLowerCase()));
    return words.length > 0 ? words.join(' ') : query;
}
