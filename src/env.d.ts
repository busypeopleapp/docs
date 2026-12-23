declare namespace App {
    interface Locals {
        /** The words of the glossary being shown (src/components/Glossary.astro). */
        glossary?: { html: string; name: string; topic: string }[];
    }
}

/** What Starlight gives to Pagefind, which has no types of its own. */
declare module 'virtual:starlight/pagefind-config' {
    export const pagefindUserConfig: Record<string, unknown>;
}

/** The options given to Starlight in astro.config.mjs. */
declare module 'virtual:starlight/user-config' {
    const config: {
        locales?: Record<string, unknown>;
        sidebar?: import('./lib/help-pages.ts').MenuItem[];
    };
    export default config;
}
