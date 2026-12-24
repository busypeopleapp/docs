---
# Written by `pnpm commands` from the help of bp: don’t edit it.
title: 'bp folders'
description: 'Create and arrange the folders of the pages.'
editUrl: false
sidebar: { order: 10 }
---

Create and arrange the folders of the pages.

Shorter: `bp fd`.

A folder is named by its id, or by its path from the root: the names of its folders then its own, separated by /, case ignored (Specs/2026); / is the root. `bp d ls` lists what a folder holds. Without a subcommand in the interactive mode, the folders: Enter goes into one, Backspace up, and n, r, m, d and a create, rename, move, trash a folder or show its access.

| Command                                           | Does                                              |
| ------------------------------------------------- | ------------------------------------------------- |
| [`bp folders create`](#bp-folders-create)         | Create a folder                                   |
| [`bp folders rename`](#bp-folders-rename)         | Rename a folder                                   |
| [`bp folders move`](#bp-folders-move)             | Move a folder into another, or among its siblings |
| [`bp folders trash`](#bp-folders-trash)           | Move folders to the trash                         |
| [`bp folders restore`](#bp-folders-restore)       | Take folders out of the trash                     |
| [`bp folders path`](#bp-folders-path)             | Print the path of a folder                        |
| [`bp folders access`](#bp-folders-access)         | Read and change who may open a folder             |
| [`bp folders access get`](#bp-folders-access-get) | Show who may open a folder, and how               |
| [`bp folders access set`](#bp-folders-access-set) | Change who may open a folder                      |

## bp folders create

Create a folder.

Shorter: `bp folders mkdir`, `bp folders new`.

```sh
bp folders create [options] <name>
```

Creates the folder in `--parent`, or at the root. The name may be a path, Specs/2027: its folders must exist, unless `--parents` creates them. A folder’s name is unique among its siblings, whatever its case.

| Flag                | Does                                             |
| ------------------- | ------------------------------------------------ |
| `--parent <folder>` | the folder to create it in (the root by default) |
| `--parents, -p`     | creates the missing folders of the path          |

## bp folders rename

Rename a folder.

```sh
bp folders rename [options] <folder> <name>
```

## bp folders move

Move a folder into another, or among its siblings.

Shorter: `bp folders mv`.

```sh
bp folders move [options] <folder>
```

`--to` moves the folder, with what it holds, into another (/ for the root), last of it. `--after` or `--before` places it next to a sibling, in the folder of `--to` or where it is.

| Flag                | Does                                |
| ------------------- | ----------------------------------- |
| `--to <folder>`     | the folder to move it into          |
| `--after <folder>`  | the folder to place it right after  |
| `--before <folder>` | the folder to place it right before |

## bp folders trash

Move folders to the trash.

Shorter: `bp folders rm`.

```sh
bp folders trash [options] <folder...>
```

A folder goes to the trash with its folders and the pages it holds; pages only linked into it stay where they are. `bp fd restore` brings it back. Without arguments in the interactive mode, the trash opens: r restores, d deletes for good.

## bp folders restore

Take folders out of the trash.

```sh
bp folders restore [options] <folder...>
```

A folder is named by its id or its name, as `bp d trash ls` lists them. It comes back with what went with it, into its folder, or at the root when that folder is gone.

## bp folders path

Print the path of a folder.

```sh
bp folders path [options] <folder>
```

Prints the path of the folder from the root (/Specs/2026), for a folder named by its id.

## bp folders access

Read and change who may open a folder.

Each entry gives a level, view, comment, edit or manage, to the workspace’s members, a member, a group, or a project’s members. A folder also gets the access of its parents, unless it is restricted; its pages get its access in turn. A project’s folder stays restricted, its members editing it and its admins managing it.

## bp folders access get

Show who may open a folder, and how.

```sh
bp folders access get [options] <folder>
```

## bp folders access set

Change who may open a folder.

```sh
bp folders access set [options] <folder>
```

Changes only the entries given, and keeps the others: `--member` alice@example.com=edit, `--group` design=comment, `--project` mobile=view, `--workspace` view; none takes an access away. `--restricted=false` gives the folder the access of its parents again.

| Flag                            | Does                                                                                       |
| ------------------------------- | ------------------------------------------------------------------------------------------ |
| `--restricted`                  | only the folder’s own entries count, not its parents'                                      |
| `--workspace <level>`           | the level of the workspace’s members: view, comment, edit, manage, or none to take it away |
| `--member <member=level>`       | a member’s access: member=level (repeat it)                                                |
| `--group <group=level>`         | a group’s access: group=level (repeat it)                                                  |
| `--project, -p <project=level>` | the access of a project’s members: project=level (repeat it)                               |
