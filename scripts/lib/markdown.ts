import GithubSlugger from 'github-slugger';
import path from 'node:path';

import type { Page, Repository } from './types.ts';

export interface Converted {
    markdown: string;
    /** Images to copy, as paths in the repository. */
    images: Set<string>;
}

interface Line {
    text: string;
    code: boolean;
}

/** Splits into lines, and tells which ones are in a fenced code block. */
function lines(markdown: string): Line[] {
    let fence: string | undefined;
    return markdown.split('\n').map((text) => {
        const mark = /^\s*(`{3,}|~{3,})(.*)$/.exec(text);
        if (fence === undefined) {
            if (mark?.[1] === undefined) return { text, code: false };
            fence = mark[1];
        } else if (
            mark?.[1]?.startsWith(fence) === true &&
            mark[2]?.trim() === ''
        ) {
            fence = undefined;
        }
        return { text, code: true };
    });
}

/** The text of a heading, without its Markdown. */
function plain(heading: string): string {
    return heading
        .replace(/\s+#+\s*$/, '')
        .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
        .replace(/[`*]/g, '')
        .trim();
}

/** Removes the title and the omitted level 2 sections. */
function body(markdown: string, page: Page): Line[] {
    const omit = new Set(page.omit);
    let title = false;
    let skipping = false;
    const kept = lines(markdown).filter(({ text, code }) => {
        const heading = code ? null : /^(#{1,2})\s+(.*)$/.exec(text);
        if (heading?.[1] === '#' && !title) {
            title = true;
            return false;
        }
        if (heading?.[2] !== undefined) {
            const name = plain(heading[2]);
            skipping = page.omit?.includes(name) ?? false;
            omit.delete(name);
        }
        return !skipping;
    });
    if (omit.size > 0) {
        throw new Error(
            `${page.file}: no section named ${[...omit].join(', ')} to omit`,
        );
    }
    return kept;
}

/** The anchors of a page, as GitHub and the site make them. */
function anchors(content: Line[]): Set<string> {
    const slugger = new GithubSlugger();
    return new Set(
        content.flatMap(({ text, code }) => {
            const heading = code ? null : /^#{1,6}\s+(.*)$/.exec(text);
            return heading?.[1] === undefined
                ? []
                : [slugger.slug(plain(heading[1]))];
        }),
    );
}

/**
 * Turns the READMEs of a repository into pages. A relative link goes to the
 * page of the site when there is one, to the file on GitHub otherwise.
 *
 * Links between pages are relative, so that an English page shown under
 * another language (not translated yet) keeps the reader in that language.
 */
export function converter(
    repositoryURL: string,
    repository: Repository,
    files: Map<string, string>,
) {
    const pages = new Map(
        repository.pages.map((page) => {
            const content = body(files.get(page.file) ?? '', page);
            return [page.file, { page, content, anchors: anchors(content) }];
        }),
    );

    return (file: string): Converted => {
        const current = pages.get(file);
        if (!current) throw new Error(`${file}: not a page`);
        const images = new Set<string>();

        const link = (image: boolean, url: string): string => {
            if (/^([a-z][a-z0-9+.-]*:|\/\/)/i.test(url)) return url;
            const [target = '', anchor] = url.split('#');
            const linked =
                target === ''
                    ? file
                    : target.startsWith('/')
                      ? target.slice(1)
                      : path.posix.join(path.posix.dirname(file), target);
            const hash = anchor === undefined ? '' : `#${anchor}`;
            if (image) {
                images.add(linked);
                return `/synced/${path.posix.basename(repositoryURL)}/${linked}`;
            }
            const to =
                pages.get(linked) ??
                pages.get(path.posix.join(linked, 'README.md'));
            // An omitted section is still on GitHub.
            if (to && (anchor === undefined || to.anchors.has(anchor))) {
                if (to === current) return hash || '#_top';
                const relative = path.posix.relative(
                    current.page.page,
                    to.page.page,
                );
                return `${relative}/${hash}`;
            }
            return `${repositoryURL}/blob/${repository.branch}/${linked}${hash}`;
        };

        const markdown = current.content
            .map(({ text, code }) => (code ? text : rewrite(text, link)))
            .join('\n')
            .trim();
        return { markdown, images };
    };
}

/** Rewrites the links of a line, except in inline code. */
function rewrite(
    text: string,
    link: (image: boolean, url: string) => string,
): string {
    // Inline code comes first: it wins when it starts before a link. A
    // link's own text may hold code, or an image (a badge).
    const token =
        /(?<label>!?\[(?:`[^`]*`|!\[[^\]]*\]\([^)]*\)|[^\]`])*\])\((?<url>[^)\s]+)(?<title>\s+"[^"]*")?\)|(?<ticks>`+)(?!`).*?(?<!`)\k<ticks>(?!`)/g;
    return text
        .replace(token, (match, ...args) => {
            const { label, url, title } = args.at(-1) as Record<
                string,
                string | undefined
            >;
            if (label === undefined || url === undefined) return match;
            return `${label}(${link(label.startsWith('!'), url)}${title ?? ''})`;
        })
        .replace(
            /^(\s*\[[^\]]+\]:\s+)(\S+)/,
            (_, label: string, url: string) => label + link(false, url),
        );
}
