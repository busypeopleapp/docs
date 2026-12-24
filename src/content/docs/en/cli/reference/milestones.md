---
# Written by `pnpm commands` from the help of bp: don’t edit it.
title: 'bp milestones'
description: 'Manage the milestones of a project.'
editUrl: false
sidebar: { order: 14 }
---

Manage the milestones of a project.

Shorter: `bp ms`.

A milestone is a goal of the project that tasks work toward, with an optional due date. It is named by its name (case ignored) or id, in the project of `--project` or the default-project preference. Milestones must be turned on in the project (`bp p update` `--milestones`).

| Command                                             | Does                                                    |
| --------------------------------------------------- | ------------------------------------------------------- |
| [`bp milestones list`](#bp-milestones-list)         | List the open milestones, by due date                   |
| [`bp milestones show`](#bp-milestones-show)         | Show a milestone and its tasks                          |
| [`bp milestones create`](#bp-milestones-create)     | Create a milestone                                      |
| [`bp milestones update`](#bp-milestones-update)     | Rename a milestone, or change its due date              |
| [`bp milestones complete`](#bp-milestones-complete) | Mark a milestone completed; its tasks don’t change      |
| [`bp milestones reopen`](#bp-milestones-reopen)     | Reopen a completed milestone                            |
| [`bp milestones delete`](#bp-milestones-delete)     | Delete a milestone; its tasks stay, without a milestone |

## bp milestones list

List the open milestones, by due date.

Shorter: `bp milestones ls`.

```sh
bp milestones list [options]
```

| Flag                  | Does                                                                  |
| --------------------- | --------------------------------------------------------------------- |
| `--project <project>` | the project: its slug or id; the default-project preference otherwise |
| `--completed, -c`     | shows the completed milestones too                                    |

## bp milestones show

Show a milestone and its tasks.

```sh
bp milestones show [options] <milestone>
```

| Flag                  | Does                                                                  |
| --------------------- | --------------------------------------------------------------------- |
| `--project <project>` | the project: its slug or id; the default-project preference otherwise |

## bp milestones create

Create a milestone.

Shorter: `bp milestones add`.

```sh
bp milestones create [options] <name>
```

| Flag                    | Does                                                                  |
| ----------------------- | --------------------------------------------------------------------- |
| `--project <project>`   | the project: its slug or id; the default-project preference otherwise |
| `--due <day>`           | its due day: 2026-12-31, tomorrow, friday, +2w...; none removes it    |
| `--description <value>` | its description, in Markdown; - reads it from stdin                   |

## bp milestones update

Rename a milestone, or change its due date.

Shorter: `bp milestones edit`.

```sh
bp milestones update [options] <milestone>
```

Only the flags given change; `--due` none removes the due date. Its description is a page: `bp docs` edits it.

| Flag                  | Does                                                                  |
| --------------------- | --------------------------------------------------------------------- |
| `--project <project>` | the project: its slug or id; the default-project preference otherwise |
| `--name <name>`       | its new name, unique in the project                                   |
| `--due <day>`         | its due day: 2026-12-31, tomorrow, friday, +2w...; none removes it    |

## bp milestones complete

Mark a milestone completed; its tasks don’t change.

Shorter: `bp milestones done`.

```sh
bp milestones complete [options] <milestone>
```

| Flag                  | Does                                                                  |
| --------------------- | --------------------------------------------------------------------- |
| `--project <project>` | the project: its slug or id; the default-project preference otherwise |

## bp milestones reopen

Reopen a completed milestone.

```sh
bp milestones reopen [options] <milestone>
```

| Flag                  | Does                                                                  |
| --------------------- | --------------------------------------------------------------------- |
| `--project <project>` | the project: its slug or id; the default-project preference otherwise |

## bp milestones delete

Delete a milestone; its tasks stay, without a milestone.

Shorter: `bp milestones rm`.

```sh
bp milestones delete [options] <milestone>
```

| Flag                  | Does                                                                  |
| --------------------- | --------------------------------------------------------------------- |
| `--project <project>` | the project: its slug or id; the default-project preference otherwise |
