export interface Page {
    /** Path of the Markdown file in its repository. */
    file: string;
    /** Path of the page on the site, without its language. */
    page: string;
    title: string;
    description: string;
    /** Position in its sidebar group. */
    order: number;
    /** Titles of the level 2 sections to leave out. */
    omit?: string[];
}

export interface Repository {
    /** The branch the pages are read from. */
    branch: string;
    /** The branch "Edit page" opens. */
    editBranch: string;
    pages: Page[];
    /** Globs of the files `pnpm explore` doesn't report. */
    ignore: string[];
}

export interface Config {
    organization: string;
    repositories: Record<string, Repository>;
}

/** Reads a repository, on GitHub or from a local clone. */
export interface Source {
    list(): Promise<string[]>;
    read(file: string): Promise<Buffer>;
}
