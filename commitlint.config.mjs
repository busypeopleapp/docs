export default {
    extends: ['@commitlint/config-conventional'],
    rules: {
        // content: pages. sync: readmes.config.ts and the sync. site: Astro,
        // Starlight, theme. tooling: the rest.
        'scope-enum': [2, 'always', ['content', 'site', 'sync', 'tooling']],
    },
};
