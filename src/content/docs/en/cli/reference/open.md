---
# Written by `pnpm commands` from the help of bp: don’t edit it.
title: 'bp open'
description: 'Open a task, page, project, chat or event in the browser.'
editUrl: false
sidebar: { order: 8 }
---

Open a task, page, project, chat or event in the browser.

Shorter: `bp o`.

```sh
bp open [options] [<ref>]
```

Opens the web app’s page of what ref names: a task number (#124), a project or project group slug, a channel, a member for your direct chat (@ and their email, full name or nickname, as in mentions; an email or me alone too), or the id of a page, event or chat. A bare name is tried as a project, then a project group, then a channel; p:, pg: and ch: name the kind (ch:general, or '#general' quoted, since # starts a comment in shells). Without ref, the workspace’s home. With `--no-browser`, or when no browser opens, prints the link.

| Flag           | Does                                  |
| -------------- | ------------------------------------- |
| `--no-browser` | Print the link rather than opening it |
