---
# Written by `pnpm commands` from the help of bp: don’t edit it.
title: 'bp alias'
description: 'Manage your shortcuts of bp commands.'
editUrl: false
sidebar: { order: 34 }
---

Manage your shortcuts of bp commands.

An alias stands for the start of a command: with `bp alias set` mine "tasks ls `--assignee` me", bp mine runs bp tasks ls `--assignee` me, followed by the words typed after mine. An alias can’t have the name of a command, and its expansion is not expanded again.

| Command                           | Does                      |
| --------------------------------- | ------------------------- |
| [`bp alias set`](#bp-alias-set)   | Create or change an alias |
| [`bp alias list`](#bp-alias-list) | List the aliases          |
| [`bp alias rm`](#bp-alias-rm)     | Remove an alias           |

## bp alias set

Create or change an alias.

```sh
bp alias set [options] <name> <expansion>
```

## bp alias list

List the aliases.

Shorter: `bp alias ls`.

```sh
bp alias list [options]
```

## bp alias rm

Remove an alias.

Shorter: `bp alias remove`.

```sh
bp alias rm [options] <name>
```
