---
name: sync-readmes
description: Explore the other BusyPeople repositories to find READMEs to publish on the documentation site, and to correct outdated ones. Covers `pnpm explore`, readmes.config.ts (pages, omit, ignore), what deserves a page, and fixing a README in its own repository. Use when a README was added, moved or removed, when a new repository joins the site, or when asked to review or refresh the READMEs.
---

# Synchronize the READMEs

`readmes.config.ts` decides which READMEs are pages. Nothing is published without an entry there.

## Explore

1. Run `pnpm explore` (released READMEs, on GitHub) or `pnpm explore:local` (the clones next to this folder, as they are on disk).
2. For each file **to sort**, read it and decide:
    - it helps someone who **uses, hosts or extends** BusyPeople without changing its code: add it to `pages`;
    - it explains the code to people who change it: add it, or its folder, to `ignore`.
3. For each file **gone**, find where it went (`git log --follow`) and update its entry, or remove it.

## Add a page

- `page` is its address, in the section where a reader looks for it, not where the code is. Don't change it afterwards: people link to it.
- `title` says what the reader gets ("Web app"), not the package's name ("web").
- `omit` leaves out the level 2 sections meant for maintainers (builds, dependencies, internals).
- A README that needs many omissions, or only makes sense with the code open, should be a page written here instead, linking to it.
- Run `pnpm sync:local && pnpm build` and read the page.
- When the README was released after the commit in `readmes.lock.json`, run `pnpm sync:update` and commit that file.

## Fix a README

When a README is wrong, unclear or outdated, check the behavior in the code, then fix it **in its repository**, on a branch from its `next`, following its `AGENTS.md`. Never fix it in the `*.synced.md` copy. Once it is released there, `pnpm sync:update` takes it, and the site shows it from its next release.

## Add a repository

It must be public: the site reads it without credentials. Add it to `repositories`, run `pnpm explore`, sort its files, then `pnpm sync:update`.
