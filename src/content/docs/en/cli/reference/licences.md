---
# Written by `pnpm commands` from the help of bp: don’t edit it.
title: 'bp licences'
description: 'The packages BusyPeople is made with, and their licenses.'
editUrl: false
sidebar: { order: 38 }
---

The packages BusyPeople is made with, and their licenses.

Shorter: `bp licenses`.

```sh
bp licences [options]
```

Lists the third-party packages bp and the server of the workspace ship. A package both ship is there once, unless its version, its license or its text differs. The server is the one of the current workspace, or of `--workspace`, even when its session ended; when its list can’t be read, bp’s own packages are still listed. Without any sign-in, only those are, and no request is made. `--json` gives the full texts too. In interactive mode, without `--cli`, `--server` or `--name`, it opens a view that searches as you type, where Enter shows a package with the text of its license.

| Flag            | Does                                                 |
| --------------- | ---------------------------------------------------- |
| `--cli`         | only the packages bp ships, read without any request |
| `--server`      | only the packages the server of the workspace ships  |
| `--name <text>` | only the packages whose name contains this text      |
