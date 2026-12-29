import starlight from '@astrojs/starlight';
import mermaid from 'astro-mermaid';
import { defineConfig } from 'astro/config';
import githubAlerts from 'starlight-github-alerts';

const organization = 'https://github.com/busypeopleapp';

export default defineConfig({
    site: process.env.SITE_URL ?? 'https://docs.busypeople.app',
    trailingSlash: 'always',
    // Pages that moved: other sites and bookmarks still have the old address.
    redirects: Object.fromEntries(
        ['en', 'fr'].map((language) => [
            `/${language}/server/deploy/docker-compose/`,
            `/${language}/server/deploy/install/`,
        ]),
    ),
    integrations: [
        // Before Starlight, which would take the diagrams for code blocks.
        mermaid({ autoTheme: true, enableLog: false }),
        starlight({
            title: 'BusyPeople Docs',
            logo: { src: './src/assets/logo-docs.svg' },
            favicon: '/favicon-docs.svg',
            routeMiddleware: './src/route-data.ts',
            customCss: [
                '@fontsource-variable/inter',
                '@fontsource-variable/rubik',
                './src/styles/theme.css',
            ],
            components: {
                Footer: './src/components/Footer.astro',
                LanguageSelect: './src/components/LanguageSelect.astro',
                MarkdownContent: './src/components/MarkdownContent.astro',
                Search: './src/components/Search.astro',
                Sidebar: './src/components/Sidebar.astro',
                SocialIcons: './src/components/SocialIcons.astro',
            },
            // Shiki has no grammar for Caddyfiles; nginx's is close.
            expressiveCode: { shiki: { langAlias: { caddyfile: 'nginx' } } },
            defaultLocale: 'en',
            locales: {
                en: { label: 'English', lang: 'en' },
                fr: { label: 'Français', lang: 'fr' },
            },
            social: [{ icon: 'github', label: 'GitHub', href: organization }],
            editLink: { baseUrl: `${organization}/docs/edit/next/` },
            plugins: [githubAlerts()],
            // A new page of a folder shows up by itself; its place is the
            // `sidebar.order` of its frontmatter. Each chapter is `collapsed`: only
            // the one of the page is open (src/components/Sidebar.astro).
            sidebar: [
                {
                    label: 'Get started',
                    translations: { fr: 'Premiers pas' },
                    collapsed: true,
                    items: [{ autogenerate: { directory: 'start' } }],
                },
                {
                    label: 'Projects and tasks',
                    translations: { fr: 'Projets et tâches' },
                    collapsed: true,
                    items: [{ autogenerate: { directory: 'projects' } }],
                },
                {
                    label: 'Documents',
                    translations: { fr: 'Documents' },
                    collapsed: true,
                    items: [{ autogenerate: { directory: 'documents' } }],
                },
                {
                    label: 'Chats',
                    translations: { fr: 'Discussions' },
                    collapsed: true,
                    items: [{ autogenerate: { directory: 'chats' } }],
                },
                {
                    label: 'Calls',
                    translations: { fr: 'Appels' },
                    collapsed: true,
                    items: [{ autogenerate: { directory: 'calls' } }],
                },
                {
                    label: 'Calendar',
                    translations: { fr: 'Agenda' },
                    collapsed: true,
                    items: [{ autogenerate: { directory: 'calendar' } }],
                },
                {
                    label: 'Home and notifications',
                    translations: { fr: 'Accueil et notifications' },
                    collapsed: true,
                    items: [{ autogenerate: { directory: 'overview' } }],
                },
                {
                    label: 'Your account',
                    translations: { fr: 'Votre compte' },
                    collapsed: true,
                    items: [{ autogenerate: { directory: 'account' } }],
                },
                {
                    label: 'Manage a workspace',
                    translations: { fr: 'Gérer un espace de travail' },
                    collapsed: true,
                    items: [{ autogenerate: { directory: 'workspace' } }],
                },
                {
                    label: 'Fix a problem',
                    translations: { fr: 'Résoudre un problème' },
                    collapsed: true,
                    items: [{ autogenerate: { directory: 'fix' } }],
                },
                {
                    label: 'Administer an instance',
                    translations: { fr: 'Administrer une instance' },
                    collapsed: true,
                    items: [{ autogenerate: { directory: 'instance' } }],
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
                        {
                            label: 'Command line (bp)',
                            translations: { fr: 'Ligne de commande (bp)' },
                            collapsed: true,
                            items: [
                                'cli/what-is-bp',
                                'cli/install',
                                'cli/sign-in',
                                'cli/first-steps',
                                'cli/your-day',
                                'cli/projects-and-tasks',
                                'cli/pages-and-files',
                                'cli/chats',
                                'cli/private-chats',
                                'cli/calendar',
                                'cli/your-account',
                                'cli/manage-a-workspace',
                                'cli/administer-an-instance',
                                'cli/scripts',
                                'cli/preferences',
                                'cli/coding-agents',
                                'cli/fix-a-problem',
                                {
                                    label: 'All the commands',
                                    translations: {
                                        fr: 'Toutes les commandes',
                                    },
                                    collapsed: true,
                                    items: [
                                        {
                                            autogenerate: {
                                                directory: 'cli/reference',
                                            },
                                        },
                                    ],
                                },
                            ],
                        },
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
