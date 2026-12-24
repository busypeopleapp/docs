---
# Written by `pnpm commands` from the help of bp: don’t edit it.
title: 'bp search'
description: 'Search tasks, pages and messages together.'
editUrl: false
sidebar: { order: 7 }
---

Search tasks, pages and messages together.

Shorter: `bp s`.

```sh
bp search [options] <words...>
```

Finds what holds words starting with each word given, case and accents ignored: tasks (title and description, or #123), pages (name and text) and messages of the channels and topics I can read (private chats are never searched). `--limit` applies to each kind. In interactive mode, it searches as you type: the arrows move among the results, Enter opens one, Esc quits.

| Flag                   | Does                                                        |
| ---------------------- | ----------------------------------------------------------- |
| `--in <kinds>`         | the kinds to search: tasks, docs, messages (all without it) |
| `--open`               | only the open tasks                                         |
| `--limit, -L <number>` | shows at most this number of items (default: 30)            |
| `--all`                | shows every item, fetching all the pages                    |
