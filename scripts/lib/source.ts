import { execFileSync } from 'node:child_process';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { parseArgs } from 'node:util';

import type { Source } from './types.ts';

/** `--local <dir>`: the folder holding clones of the repositories. */
export function localDirectory(): string | undefined {
    return parseArgs({ options: { local: { type: 'string' } } }).values.local;
}

export function openSource(
    organization: string,
    repository: string,
    ref: string,
    local: string | undefined,
): Source {
    return local === undefined
        ? github(`${organization}/${repository}`, ref)
        : clone(path.resolve(local, repository));
}

/** The files of a local clone as they are on disk, uncommitted edits included. */
function clone(directory: string): Source {
    return {
        list: async () =>
            execFileSync('git', ['-C', directory, 'ls-files'], {
                encoding: 'utf8',
                maxBuffer: 64 * 1024 * 1024,
            })
                .split('\n')
                .filter(Boolean),
        read: (file) => readFile(path.join(directory, file)),
    };
}

/** Asks GitHub for an address. GITHUB_TOKEN only raises the rate limit. */
async function get(url: string): Promise<Response> {
    const token = process.env['GITHUB_TOKEN'];
    const response = await fetch(url, {
        headers: token ? { authorization: `Bearer ${token}` } : {},
    });
    if (!response.ok) {
        throw new Error(`${url}: ${response.status} ${response.statusText}`);
    }
    return response;
}

/** The latest commit of a branch on GitHub. */
export async function latestCommit(
    organization: string,
    repository: string,
    branch: string,
): Promise<string> {
    const response = await get(
        `https://api.github.com/repos/${organization}/${repository}/commits/${branch}`,
    );
    return ((await response.json()) as { sha: string }).sha;
}

/** The files of a branch or a commit on GitHub. */
function github(name: string, ref: string): Source {
    return {
        list: async () => {
            const response = await get(
                `https://api.github.com/repos/${name}/git/trees/${ref}?recursive=1`,
            );
            const { tree, truncated } = (await response.json()) as {
                tree: { path: string; type: string }[];
                truncated: boolean;
            };
            if (truncated) {
                throw new Error(`${name}: GitHub cut the list of files`);
            }
            return tree.filter((e) => e.type === 'blob').map((e) => e.path);
        },
        read: async (file) => {
            const response = await get(
                `https://raw.githubusercontent.com/${name}/${ref}/${file}`,
            );
            return Buffer.from(await response.arrayBuffer());
        },
    };
}
