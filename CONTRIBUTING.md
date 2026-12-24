# Contributing

Thanks for helping with the BusyPeople documentation. By contributing, you agree that your contributions are licensed under the project's [MIT License](LICENSE.md). Everyone taking part follows the [Code of Conduct](CODE_OF_CONDUCT.md). To report a security vulnerability, follow the [security policy](SECURITY.md).

## Fix a page

"Edit page", at the bottom of every page, opens the right file: here, or in the repository of the README the page comes from. A README is always fixed in its own repository, and the site takes the fix in its first release after that one.

## Make a change here

`next`, the default branch, gathers the next release; `main` only holds released code. Both are protected: every change goes through a pull request to `next`, from a branch of your fork.

```sh
git switch -c my-change next
# edit, then check
pnpm lint && pnpm test && pnpm sync && pnpm type-check && pnpm build
git commit -m "docs(content): explain guest invitations"
```

Commit messages follow [Conventional Commits](https://www.conventionalcommits.org/), with these scopes: `content` (pages), `sync` (the READMEs and their synchronization), `site` (Astro, menu, theme) and `tooling`. A pull request lands on `next` as one commit, titled after it: its title appears in the changelog. It is published with the next release.

Never edit [`CHANGELOG.md`](CHANGELOG.md): the `Changelog` workflow regenerates it from the commit messages after each merge.

How to write a page, add a README or translate is in [`skills/`](skills/), for humans and AI agents alike.

## AI-assisted contributions

You may use AI tools to contribute, as long as you say so: tick the matching box of the pull request template, and keep the `Co-Authored-By:` trailer in your commits. You stay the author: read, understand and check every line before you open the pull request.
