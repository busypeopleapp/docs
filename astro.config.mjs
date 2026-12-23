import starlight from '@astrojs/starlight';
import mermaid from 'astro-mermaid';
import { defineConfig } from 'astro/config';
import githubAlerts from 'starlight-github-alerts';

const organization = 'https://github.com/busypeopleapp';

export default defineConfig({
    site: process.env.SITE_URL ?? 'https://docs.busypeople.app',
    redirects: { '/': '/en/' },
    trailingSlash: 'always',
    integrations: [
        // Before Starlight, which would take the diagrams for code blocks.
        mermaid({ autoTheme: true, enableLog: false }),
        starlight({
            title: 'BusyPeople Docs',
            logo: { src: './src/assets/logo-docs.svg' },
            favicon: '/favicon-docs.svg',
            customCss: [
                '@fontsource-variable/inter',
                '@fontsource-variable/rubik',
                './src/styles/theme.css',
            ],
            components: {
                MarkdownContent: './src/components/MarkdownContent.astro',
                Search: './src/components/Search.astro',
            },
            // Shiki has no grammar for Caddyfiles; nginx's is close.
            expressiveCode: { shiki: { langAlias: { caddyfile: 'nginx' } } },
            defaultLocale: 'en',
            locales: {
                en: { label: 'English', lang: 'en' },
                fr: { label: 'Français', lang: 'fr' },
            },
            social: [{ icon: 'github', label: 'GitHub', href: organization }],
            editLink: { baseUrl: `${organization}/docs/edit/main/` },
            plugins: [githubAlerts()],
            // A new page of a folder shows up by itself; its place is the
            // `sidebar.order` of its frontmatter.
            sidebar: [
                {
                    label: 'Get started',
                    translations: { fr: 'Premiers pas' },
                    items: [{ autogenerate: { directory: 'start' } }],
                },
                {
                    label: 'Projects and tasks',
                    translations: { fr: 'Projets et tâches' },
                    items: [{ autogenerate: { directory: 'projects' } }],
                },
                {
                    label: 'Documents',
                    translations: { fr: 'Documents' },
                    items: [{ autogenerate: { directory: 'documents' } }],
                },
                {
                    label: 'Chats',
                    translations: { fr: 'Discussions' },
                    items: [{ autogenerate: { directory: 'chats' } }],
                },
                {
                    label: 'Calls',
                    translations: { fr: 'Appels' },
                    items: [{ autogenerate: { directory: 'calls' } }],
                },
                {
                    label: 'Calendar',
                    translations: { fr: 'Agenda' },
                    items: [{ autogenerate: { directory: 'calendar' } }],
                },
                {
                    label: 'Home and notifications',
                    translations: { fr: 'Accueil et notifications' },
                    items: [{ autogenerate: { directory: 'overview' } }],
                },
                {
                    label: 'Apps',
                    translations: { fr: 'Applications' },
                    collapsed: true,
                    items: [
                        'apps/overview',
                        'apps/web',
                        'apps/desktop',
                        {
                            label: 'Mobile',
                            items: [
                                { autogenerate: { directory: 'apps/mobile' } },
                            ],
                        },
                        'apps/command-line',
                    ],
                },
                {
                    label: 'Server',
                    translations: { fr: 'Serveur' },
                    collapsed: true,
                    items: [
                        'server/overview',
                        {
                            label: 'Deploy',
                            translations: { fr: 'Déployer' },
                            items: [
                                {
                                    autogenerate: {
                                        directory: 'server/deploy',
                                    },
                                },
                            ],
                        },
                    ],
                },
                {
                    label: 'Developers',
                    translations: { fr: 'Développeurs' },
                    collapsed: true,
                    items: [{ autogenerate: { directory: 'developers' } }],
                },
            ],
        }),
    ],
});
