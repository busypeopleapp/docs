---
name: next-branch
description: How the branches next and main work in this repository. Covers branching from next and opening pull requests into it, what a merge does, how a release moves main and publishes the site, and hotfixes from main. Use when starting a branch, choosing a pull request's base, or preparing a hotfix or a release.
---

# The next branch

`next`, the default branch, gathers the next release. `main` only holds released code. Nobody commits or pushes to either: every change is a pull request.

| To                    | Branch from | Pull request into |
| --------------------- | ----------- | ----------------- |
| Change anything       | `next`      | `next`            |
| Fix the site as it is | `main`      | `main`            |

```sh
git fetch origin
git switch -c my-change --no-track origin/next
```

(`upstream` instead of `origin` in a fork.)

## What a merge does

A pull request lands on `next` as one squashed commit. The `Changelog` workflow then updates `CHANGELOG.md`: never edit it. Nothing is built or published.

## Releases and hotfixes

Maintainers only: never create a tag or run these on your own.

- **Before a release:** `pnpm sync:update`, in a pull request, takes the READMEs released since.
- **Release:** `gh workflow run release.yml -f version=v1.2.3` writes the changelog, moves `main` to that commit and tags it. The `Publish` workflow then publishes the image of the site.
- **Hotfix:** merged into `main`, then released with `-f from=main`. The workflow merges `main` back into `next`, which keeps its own `CHANGELOG.md`. A run that stopped halfway is run again with the same inputs; after a conflict, merge by hand, as a merge commit. While `next` lacks a commit of `main`, it can't be released.
