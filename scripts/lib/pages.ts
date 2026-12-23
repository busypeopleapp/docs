import { createHash } from 'node:crypto';

const FRONTMATTER = /^---\n([\s\S]*?)\n---\n/;
const FIELD = /^translationOf: *["']?([0-9a-f]+)["']?$/m;

/** The fingerprint of a page's text, whatever its frontmatter. */
export function fingerprint(page: string): string {
    const text = page.replace(FRONTMATTER, '').trim();
    return createHash('sha256').update(text).digest('hex').slice(0, 12);
}

/** The fingerprint of the English text a translation was made from. */
export function translationOf(page: string): string | undefined {
    return FIELD.exec(FRONTMATTER.exec(page)?.[1] ?? '')?.[1];
}

export function withFingerprint(page: string, value: string): string {
    // Quoted: only digits would be a number.
    const field = `translationOf: '${value}'`;
    return page.replace(FRONTMATTER, (_, fields: string) => {
        const updated = FIELD.test(fields)
            ? fields.replace(FIELD, field)
            : `${fields}\n${field}`;
        return `---\n${updated}\n---\n`;
    });
}
