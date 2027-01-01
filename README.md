<p align="center">
  <img src=".github/assets/logo-docs.svg" alt="BusyPeople Docs" width="120">
</p>

<h1 align="center">BusyPeople Docs</h1>

<h3 align="center"><a href="https://docs.busypeople.app">Read the documentation at docs.busypeople.app →</a></h3>

The documentation and help site of BusyPeople, an open source workspace for teams that you can host yourself. It gathers the READMEs of the other repositories that are useful outside of them, and pages written here, in English and French, with a search engine.

Built with [Starlight](https://starlight.astro.build) (Astro): a static site, with no server and no outside search service.

## Quick start

Needs Node.js (version in [`.nvmrc`](.nvmrc)) and pnpm (version in [`package.json`](package.json)).

```sh
pnpm install
pnpm sync    # fetches the READMEs of the other repositories from GitHub
pnpm dev     # http://localhost:4321
```

The search only works on the built site: `pnpm build && pnpm preview`.

## Where pages come from

| Pages                 | Where                                                                                     | To change one                                               |
| --------------------- | ----------------------------------------------------------------------------------------- | ----------------------------------------------------------- |
| Written here          | `src/content/docs/en/`                                                                    | Edit the file                                               |
| READMEs, synchronized | [`readmes.config.ts`](readmes.config.ts) names them; written as `*.synced.md`, not in git | Edit the README in its repository                           |
| Commands of `bp`      | `src/content/docs/{en,fr}/cli/reference/`, from `bp --help`                               | Edit the help in the `cli` repository, then `pnpm commands` |
| Translations          | `src/content/docs/fr/`, same paths                                                        | Edit the file; a page without one shows the English text    |

`pnpm sync` reads each repository at the commit [`readmes.lock.json`](readmes.lock.json) names, on its `main` branch: the site describes released code, and a commit of this repository always builds the same site. `pnpm sync:update` moves those commits to the latest of `main`: commit the file it changes. The sync removes the README's title, leaves out the sections `omit` names, and rewrites the links: to the page of the site when there is one, to GitHub otherwise.

The sections of the menu are in [`astro.config.mjs`](astro.config.mjs). A new page in an existing folder shows up by itself.

## Language and theme

`/` opens the site in the language chosen before, else in the first one of the browser that the site has, else in English. A page keeps the language of its address, so that a link shows the same page to everyone. The theme follows the system until the reader chooses one. Both choices stay in the browser's `localStorage` (`docs-language`, `starlight-theme`).

## Search engines

The home pages (`/`, `/en/`, `/fr/`) give the site's name, "BusyPeople Docs", as a schema.org `WebSite` ([`src/lib/site-name.ts`](src/lib/site-name.ts)): without it, Google can show the name of the parent domain. `/robots.txt` names the sitemap, `/sitemap-index.xml`, which Starlight writes at each build.

## The list of help pages

Each build also writes `/en/help-pages.json` and `/fr/help-pages.json`, for the apps to search the help and open a page:

```json
{
    "version": 1,
    "lang": "en",
    "pages": [
        {
            "title": "Add and manage members",
            "description": "…",
            "chapter": "Manage a workspace",
            "url": "https://docs.busypeople.app/en/workspace/members/",
            "headings": [{ "text": "Resend an invitation", "url": "…" }]
        }
    ]
}
```

They hold every page but those of `server/`, `developers/` and `cli/reference/`, only when it is written in that language. Headings that many pages have, such as "An example", are left out. `version` changes when an app that reads the file would have to change too.

## The install script

[`public/install.sh`](public/install.sh) installs BusyPeople on a server, as the page `server/deploy/install` explains. The site serves it at `/install.sh`, and `https://get.busypeople.app` is its short address. It holds the same `compose.yaml` and `Caddyfile` as the page: change them together, a test compares them.

## Commands

| Command                                | Does                                                                                      |
| -------------------------------------- | ----------------------------------------------------------------------------------------- |
| `pnpm sync`, `pnpm sync:local`         | Writes the synchronized pages, from GitHub or from the clones next to this folder         |
| `pnpm sync:update`                     | Takes the latest released READMEs                                                         |
| `pnpm explore`, `pnpm explore:local`   | Lists the READMEs that are neither a page nor ignored, and the pages whose README is gone |
| `pnpm commands [bp]`                   | Writes the reference of `bp` in both languages, from the `bp` given or the one installed  |
| `pnpm changelog`                       | Writes `CHANGELOG.md` from the commit messages: the workflows run it, never commit it     |
| `pnpm translations`                    | Lists the pages to translate, and the translations whose English text changed             |
| `pnpm translations fr/server/overview` | Marks a translation as up to date                                                         |
| `pnpm dev`                             | Runs the site, without search                                                             |
| `pnpm build`                           | Builds it in `dist/` and checks its addresses                                             |
| `pnpm lint`, `pnpm lint:fix`           | Checks or fixes the format                                                                |
| `pnpm type-check`, `pnpm test`         | Checks the scripts                                                                        |

## Publication

`next`, the default branch, gathers the next release, and `main` only holds released code: see the [`next-branch` skill](skills/next-branch/SKILL.md). A merge publishes nothing: the `Changelog` workflow only regenerates [`CHANGELOG.md`](CHANGELOG.md) from the commit messages.

A maintainer runs the `Release` workflow (`gh workflow run release.yml -f version=v1.2.3`): it writes the version's section of the changelog, moves `main` to that commit of `next` and tags it. The `Publish` workflow then builds the site for `https://docs.busypeople.app`, puts it in a Caddy image ([`docker/`](docker/)), checks what the image serves and publishes it as `ghcr.io/busypeopleapp/docs`, tagged `v1.2.3` and `latest`. Before a release, take the latest READMEs with `pnpm sync:update`.

The container listens on port 8080 (plain HTTP, non-root, works read-only with a `/tmp`) and answers `/healthz`. TLS and HSTS are the front proxy's job. The address is built in, so build your own image for another one:

```sh
pnpm sync
SITE_URL=https://docs.example.com pnpm build
docker build -f docker/Dockerfile -t busypeople-docs .
docker run --rm -p 8080:8080 busypeople-docs
```

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md).

## License

[MIT](LICENSE.md)
