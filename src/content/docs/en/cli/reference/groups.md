---
# Written by `pnpm commands` from the help of bp: don’t edit it.
title: 'bp groups'
description: 'List the groups of members, and manage them.'
editUrl: false
sidebar: { order: 29 }
---

List the groups of members, and manage them.

Shorter: `bp g`.

A group gives its members access to pages together, and is mentioned at once. It is named by its name or its id. Everything but list, show and members list is for the admins of the workspace. The groups of projects are `bp pg`; the pages a group reads first are `bp d read-first` `--group`.

| Command                                                 | Does                                               |
| ------------------------------------------------------- | -------------------------------------------------- |
| [`bp groups list`](#bp-groups-list)                     | List the groups, by name                           |
| [`bp groups show`](#bp-groups-show)                     | Show a group and its members                       |
| [`bp groups create`](#bp-groups-create)                 | Create a group of members                          |
| [`bp groups update`](#bp-groups-update)                 | Rename a group, or change its description          |
| [`bp groups remove`](#bp-groups-remove)                 | Delete groups                                      |
| [`bp groups members`](#bp-groups-members)               | List the members of a group, add and remove some   |
| [`bp groups members list`](#bp-groups-members-list)     | List the members of a group, the first added first |
| [`bp groups members add`](#bp-groups-members-add)       | Add members to a group                             |
| [`bp groups members remove`](#bp-groups-members-remove) | Remove members from a group                        |

## bp groups list

List the groups, by name.

Shorter: `bp groups ls`.

```sh
bp groups list [options] [search]
```

The search is looked for in the names. In the interactive mode, a view: Enter shows a group, m opens its members, and for the admins n makes a group, e changes one, d deletes one.

| Flag                   | Does                                             |
| ---------------------- | ------------------------------------------------ |
| `--limit, -L <number>` | shows at most this number of items (default: 30) |
| `--all`                | shows every item, fetching all the pages         |

## bp groups show

Show a group and its members.

```sh
bp groups show [options] <group>
```

## bp groups create

Create a group of members.

Shorter: `bp groups add`.

```sh
bp groups create [options] <name>
```

Two groups can’t have the same name, whatever its case.

| Flag                          | Does                                   |
| ----------------------------- | -------------------------------------- |
| `--description <description>` | its description                        |
| `--member, -m <member>`       | a member to add to it; can be repeated |

## bp groups update

Rename a group, or change its description.

Shorter: `bp groups edit`.

```sh
bp groups update [options] <group>
```

Only what is given changes; `--description` "" clears it. Without a flag in the interactive mode, a form has both.

| Flag                          | Does            |
| ----------------------------- | --------------- |
| `--name <name>`               | its new name    |
| `--description <description>` | its description |

## bp groups remove

Delete groups.

Shorter: `bp groups rm`.

```sh
bp groups remove [options] <group>...
```

Their members stay in the workspace, without the access the group gave them.

## bp groups members

List the members of a group, add and remove some.

## bp groups members list

List the members of a group, the first added first.

Shorter: `bp groups members ls`.

```sh
bp groups members list [options] <group>
```

In the interactive mode, a view: for the admins, a adds members and d removes one.

| Flag                   | Does                                             |
| ---------------------- | ------------------------------------------------ |
| `--limit, -L <number>` | shows at most this number of items (default: 30) |
| `--all`                | shows every item, fetching all the pages         |

## bp groups members add

Add members to a group.

```sh
bp groups members add [options] <group> <member>...
```

## bp groups members remove

Remove members from a group.

Shorter: `bp groups members rm`.

```sh
bp groups members remove [options] <group> <member>...
```
