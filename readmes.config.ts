import type { Config } from './scripts/lib/types.ts';

/**
 * The READMEs the site publishes, and where each one goes. `pnpm sync` turns
 * them into pages; `pnpm explore` reports the READMEs named nowhere here.
 */
export default {
    organization: 'busypeopleapp',
    repositories: {
        server: {
            // The site describes released code (main); edits go to next.
            branch: 'main',
            editBranch: 'next',
            pages: [
                {
                    file: 'deployments/compose/README.md',
                    page: 'server/deploy/docker-compose',
                    title: 'Server with Docker Compose',
                    description:
                        'Run the BusyPeople server on one Linux host with Docker Compose.',
                    order: 2,
                    // How the project builds its images: for maintainers.
                    omit: ['The images'],
                },
                {
                    file: 'cmd/sfu/README.md',
                    page: 'server/deploy/calls',
                    title: 'Calls (SFU)',
                    description:
                        'The media server of calls: run it, scale it and configure it.',
                    order: 4,
                },
                {
                    file: 'cmd/turn/README.md',
                    page: 'server/deploy/turn',
                    title: 'Calls behind firewalls (TURN)',
                    description:
                        'The STUN/TURN server that lets devices behind strict firewalls join calls.',
                    order: 5,
                },
                {
                    file: 'pkg/integration/README.md',
                    page: 'developers/integrations',
                    title: 'Integrations and bots',
                    description: 'Write a bot or an integration in Go.',
                    order: 2,
                },
                {
                    file: 'internal/pkg/mcp/README.md',
                    page: 'developers/mcp',
                    title: 'MCP server',
                    description:
                        'The MCP server that lets AI apps work in a workspace.',
                    order: 3,
                    omit: ['Dependencies'],
                },
                {
                    file: 'pkg/api/README.md',
                    page: 'developers/go-api-client',
                    title: 'Go client: REST API',
                    description: 'The Go client of the REST API.',
                    order: 4,
                    omit: ['Regeneration'],
                },
                {
                    file: 'pkg/realtime/README.md',
                    page: 'developers/go-realtime-client',
                    title: 'Go client: live events',
                    description: 'The Go client of the realtime socket.',
                    order: 5,
                },
                {
                    file: 'pkg/e2ee/README.md',
                    page: 'developers/go-e2ee-client',
                    title: 'Go client: encrypted chats',
                    description: 'The Go client of end-to-end encryption.',
                    order: 6,
                },
                {
                    file: 'internal/pkg/saas/README.md',
                    page: 'developers/sell-workspaces',
                    title: 'Sell workspaces',
                    description:
                        'Drive an instance from your own SaaS: plans, workspaces and usage.',
                    order: 7,
                    omit: ['Dependencies', 'fx integration'],
                },
                {
                    file: 'pkg/saasclient/README.md',
                    page: 'developers/go-saas-client',
                    title: 'Go client: sell workspaces',
                    description: 'The Go client of the /saas routes.',
                    order: 8,
                },
            ],
            // Read and left out: internal packages and tools, for people who
            // work on the server's code, on GitHub.
            ignore: [
                'README.md',
                'cmd/**',
                'db/**',
                'internal/**',
                'locales/**',
                'pkg/config/**',
                'pkg/emoji/**',
                'pkg/ranks/**',
                'pkg/slicesteroid/**',
                'pkg/slugs/**',
                'pkg/types/**',
                'pkg/useragent/**',
                'pkg/validators/**',
                'pkg/version/**',
                'scripts/**',
                'thirdparty/**',
            ],
        },
        web: {
            branch: 'main',
            editBranch: 'next',
            pages: [
                {
                    file: 'apps/web/DEPLOYMENT.md',
                    page: 'server/deploy/web-app',
                    title: 'Web app',
                    description:
                        'Run the web app next to the server, with its domains and certificates.',
                    order: 3,
                    omit: ['Building the image locally', 'The CI runner'],
                },
            ],
            ignore: ['README.md', 'packages/**'],
        },
    },
} satisfies Config;
