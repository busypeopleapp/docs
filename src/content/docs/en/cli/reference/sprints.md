---
# Written by `pnpm commands` from the help of bp: don’t edit it.
title: 'bp sprints'
description: 'Show and close the sprints of a project.'
editUrl: false
sidebar: { order: 15 }
---

Show and close the sprints of a project.

Shorter: `bp sp`.

Sprints are periods of the same length, numbered from 1, that follow each other from the project’s sprint settings (`bp p update` `--sprints`). A sprint is named by its number, or current, in the project of `--project` or the default-project preference.

| Command                                 | Does                                                                                 |
| --------------------------------------- | ------------------------------------------------------------------------------------ |
| [`bp sprints list`](#bp-sprints-list)   | List the sprints, oldest first, up to a few after the current one                    |
| [`bp sprints show`](#bp-sprints-show)   | Show a sprint and its tasks; the current one by default                              |
| [`bp sprints close`](#bp-sprints-close) | Close the current sprint: its open tasks move to the next one, which becomes current |

## bp sprints list

List the sprints, oldest first, up to a few after the current one.

Shorter: `bp sprints ls`.

```sh
bp sprints list [options]
```

| Flag                  | Does                                                                  |
| --------------------- | --------------------------------------------------------------------- |
| `--project <project>` | the project: its slug or id; the default-project preference otherwise |
| `--upcoming <value>`  | how many sprints after the current one to show, up to 52 (default: 3) |

## bp sprints show

Show a sprint and its tasks; the current one by default.

```sh
bp sprints show [options] [sprint|current]
```

| Flag                  | Does                                                                  |
| --------------------- | --------------------------------------------------------------------- |
| `--project <project>` | the project: its slug or id; the default-project preference otherwise |

## bp sprints close

Close the current sprint: its open tasks move to the next one, which becomes current.

```sh
bp sprints close [options]
```

| Flag                  | Does                                                                  |
| --------------------- | --------------------------------------------------------------------- |
| `--project <project>` | the project: its slug or id; the default-project preference otherwise |
