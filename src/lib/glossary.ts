/** What the glossary looks in: the word, and its description. */
export interface Entry {
    name: string;
    text: string;
}

/** Lower case, without accents: "Étiquette" is found with "etiq". */
export function plain(text: string): string {
    return text
        .normalize('NFD')
        .replace(/\p{Diacritic}/gu, '')
        .replaceAll('’', "'")
        .toLowerCase()
        .trim();
}

/** The letter a word is listed under: E for "Étiquette". */
export function letterOf(name: string): string {
    return plain(name).charAt(0).toUpperCase();
}

/** The end of a word's address: `end-to-end-encryption`. */
export function slug(name: string): string {
    return plain(name)
        .replace(/[^\p{L}\p{N}]+/gu, '-')
        .replace(/^-|-$/g, '');
}

/**
 * The entries whose word contains the query. When there is none, those whose
 * description does, and `mentioned` is true.
 */
export function find<T extends Entry>(
    entries: T[],
    query: string,
): { found: T[]; mentioned: boolean } {
    const wanted = plain(query);
    const named = entries.filter(({ name }) => plain(name).includes(wanted));
    if (named.length > 0) return { found: named, mentioned: false };

    const found = entries.filter(({ text }) => plain(text).includes(wanted));
    return { found, mentioned: found.length > 0 };
}
