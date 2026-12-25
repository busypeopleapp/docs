# AGENTS.md

Guidance for AI coding agents working in this repository: the documentation and help site of BusyPeople, built with Starlight. The [README](README.md) has the commands and explains where pages come from. Read the matching skill under [`skills/`](skills/) before working on its topic.

## Always-on rules

- **Workflow:** never commit or push on `next` or `main`. Work on a branch from `next`, the default branch, and open a pull request to `next` (see the `next-branch` skill). Never edit `CHANGELOG.md`: a workflow regenerates it after each merge. Never create a tag or start a release on your own. Commit messages are `type(scope): subject`, with the scopes `content`, `site`, `sync` and `tooling`.
- **Synchronized pages:** never edit a `*.synced.md` file: `pnpm sync` overwrites it. Fix the README in its own repository, following that repository's rules, on a branch from its `next`.
- **Commands of `bp`:** never edit `cli/reference/`: `pnpm commands` overwrites it, from the help of `bp`.
- **Other repositories:** exploring them is read-only. Change one only when asked to.
- **Facts:** write only what the code, a README or the running app shows. Never present as available an app or a feature that isn't released.
- **Languages:** English is the source, in `src/content/docs/en/`; the translation of a page has the same path under `fr/`. Changing an English page means updating its translation, then marking it (see the `translate` skill).
- **Links:** between pages, always relative and ending with `/` (`../deploy/turn/`), so that a page shown in another language keeps its reader there. `pnpm build` fails on a broken one.
- **Pages the server links to:** its mails link to pages here. Before removing, renaming or moving a page, check that the server doesn't use it (see the `write-a-page` skill).
- **Product name:** write it `BusyPeople`. The site covers any instance: use `example.com` in addresses.
- **AI disclosure:** see the `ai-contributions` skill.
- **READMEs' versions:** `readmes.lock.json` names the commits they are read at. Only `pnpm sync:update` changes it.
- **Before finishing:** `pnpm lint:fix`, `pnpm test`, `pnpm type-check`, `pnpm sync`, `pnpm build`.

## Skills

| Skill                                                  | Read it when                                                                          |
| ------------------------------------------------------ | ------------------------------------------------------------------------------------- |
| [`sync-readmes`](skills/sync-readmes/SKILL.md)         | Exploring the other repositories, adding or updating their READMEs                    |
| [`write-a-page`](skills/write-a-page/SKILL.md)         | Writing, removing, renaming or moving a page here, or changing the menu               |
| [`write-user-help`](skills/write-user-help/SKILL.md)   | Writing or reviewing help for the people who use BusyPeople                           |
| [`translate`](skills/translate/SKILL.md)               | Translating a page, or updating a translation                                         |
| [`next-branch`](skills/next-branch/SKILL.md)           | Starting a branch, choosing a pull request's base, or preparing a hotfix or a release |
| [`ai-contributions`](skills/ai-contributions/SKILL.md) | Committing, or opening or describing a pull request                                   |
