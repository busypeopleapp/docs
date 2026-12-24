---
# Written by `pnpm commands` from the help of bp: don’t edit it.
title: 'bp project-groups'
description: 'Manage the project groups.'
editUrl: false
sidebar: { order: 12 }
---

Manage the project groups.

Shorter: `bp pg`.

A project group gathers projects: its members are members of its projects, and its task statuses and label categories are theirs too.

| Command                                                                             | Does                                                                               |
| ----------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| [`bp project-groups list`](#bp-project-groups-list)                                 | List the project groups                                                            |
| [`bp project-groups show`](#bp-project-groups-show)                                 | Show a project group: its details and projects                                     |
| [`bp project-groups create`](#bp-project-groups-create)                             | Create a project group                                                             |
| [`bp project-groups update`](#bp-project-groups-update)                             | Change a project group                                                             |
| [`bp project-groups delete`](#bp-project-groups-delete)                             | Delete a project group; its projects stay, out of any group                        |
| [`bp project-groups members`](#bp-project-groups-members)                           | Manage the members of a project group                                              |
| [`bp project-groups members list`](#bp-project-groups-members-list)                 | List the members of a project group                                                |
| [`bp project-groups members add`](#bp-project-groups-members-add)                   | Add members to a project group                                                     |
| [`bp project-groups members rm`](#bp-project-groups-members-rm)                     | Remove members from a project group; they keep what they have through other groups |
| [`bp project-groups admins`](#bp-project-groups-admins)                             | Grant or take back the admin role of a project group                               |
| [`bp project-groups admins add`](#bp-project-groups-admins-add)                     | Make members admins of a project group                                             |
| [`bp project-groups admins rm`](#bp-project-groups-admins-rm)                       | Take back the admin role of members of a project group; they stay members          |
| [`bp project-groups statuses`](#bp-project-groups-statuses)                         | Manage the task statuses                                                           |
| [`bp project-groups statuses list`](#bp-project-groups-statuses-list)               | List the task statuses                                                             |
| [`bp project-groups statuses add`](#bp-project-groups-statuses-add)                 | Add a task status                                                                  |
| [`bp project-groups statuses update`](#bp-project-groups-statuses-update)           | Change a task status                                                               |
| [`bp project-groups statuses rm`](#bp-project-groups-statuses-rm)                   | Delete a task status                                                               |
| [`bp project-groups labels`](#bp-project-groups-labels)                             | Manage the label categories and their values                                       |
| [`bp project-groups labels list`](#bp-project-groups-labels-list)                   | List the label categories and their values                                         |
| [`bp project-groups labels add`](#bp-project-groups-labels-add)                     | Add a label category                                                               |
| [`bp project-groups labels update`](#bp-project-groups-labels-update)               | Change a label category                                                            |
| [`bp project-groups labels rm`](#bp-project-groups-labels-rm)                       | Delete a label category and its values                                             |
| [`bp project-groups labels values`](#bp-project-groups-labels-values)               | Manage the values of a label category                                              |
| [`bp project-groups labels values add`](#bp-project-groups-labels-values-add)       | Add a value to a label category                                                    |
| [`bp project-groups labels values update`](#bp-project-groups-labels-values-update) | Change or move a value of a label category                                         |
| [`bp project-groups labels values rm`](#bp-project-groups-labels-values-rm)         | Delete a value of a label category                                                 |

## bp project-groups list

List the project groups.

Shorter: `bp project-groups ls`.

```sh
bp project-groups list [options]
```

| Flag                   | Does                                             |
| ---------------------- | ------------------------------------------------ |
| `--limit, -L <number>` | shows at most this number of items (default: 30) |
| `--all`                | shows every item, fetching all the pages         |

## bp project-groups show

Show a project group: its details and projects.

```sh
bp project-groups show [options] <group>
```

| Flag        | Does                                           |
| ----------- | ---------------------------------------------- |
| `--web, -W` | opens it in the browser rather than showing it |

## bp project-groups create

Create a project group.

Shorter: `bp project-groups add`.

```sh
bp project-groups create [options] <name>
```

The server makes its slug from the name; `bp pg update` `--slug` changes it. Workspace admins create groups.

| Flag                          | Does                                              |
| ----------------------------- | ------------------------------------------------- |
| `--description <description>` | its description                                   |
| `--icon <name>`               | its Lucide icon name, such as folder              |
| `--private`                   | seen only by its members and the workspace admins |

## bp project-groups update

Change a project group.

Shorter: `bp project-groups edit`.

```sh
bp project-groups update [options] <group>
```

| Flag                          | Does                                                |
| ----------------------------- | --------------------------------------------------- |
| `--name <name>`               | the new name                                        |
| `--slug <slug>`               | the new slug: lowercase letters, digits and hyphens |
| `--description <description>` | the new description; empty removes it               |
| `--icon <name>`               | the new Lucide icon name; empty removes it          |
| `--private`                   | private, or open with `--private=false`             |

## bp project-groups delete

Delete a project group; its projects stay, out of any group.

Shorter: `bp project-groups rm`.

```sh
bp project-groups delete [options] <group>
```

## bp project-groups members

Manage the members of a project group.

Shorter: `bp project-groups m`.

The members of a group are members of each of its projects. Its admins manage it: `bp pg admins`.

## bp project-groups members list

List the members of a project group.

Shorter: `bp project-groups members ls`.

```sh
bp project-groups members list [options] <group>
```

| Flag                   | Does                                                                          |
| ---------------------- | ----------------------------------------------------------------------------- |
| `--limit, -L <number>` | shows at most this number of items (default: 30)                              |
| `--all`                | shows every item, fetching all the pages                                      |
| `--admins`             | only the admins of the group                                                  |
| `--search, -s <words>` | only the members whose names or email hold these words (3 characters or more) |

## bp project-groups members add

Add members to a project group.

```sh
bp project-groups members add [options] <group> <member>...
```

## bp project-groups members rm

Remove members from a project group; they keep what they have through other groups.

Shorter: `bp project-groups members remove`.

```sh
bp project-groups members rm [options] <group> <member>...
```

## bp project-groups admins

Grant or take back the admin role of a project group.

Granting the admin role makes the member a member of the group first if needed; taking it back leaves them a member. `bp pg members ls` `--admins` lists them.

## bp project-groups admins add

Make members admins of a project group.

```sh
bp project-groups admins add [options] <group> <member>...
```

## bp project-groups admins rm

Take back the admin role of members of a project group; they stay members.

Shorter: `bp project-groups admins remove`.

```sh
bp project-groups admins rm [options] <group> <member>...
```

## bp project-groups statuses

Manage the task statuses.

Shorter: `bp project-groups st`.

A task with no status is to do. Each status says which statuses a task may come from: `--from-todo` for a task with no status, `--after` for the others.

## bp project-groups statuses list

List the task statuses.

Shorter: `bp project-groups statuses ls`.

```sh
bp project-groups statuses list [options] <group>
```

## bp project-groups statuses add

Add a task status.

Shorter: `bp project-groups statuses create`.

```sh
bp project-groups statuses add [options] <group> <name>
```

| Flag               | Does                                                         |
| ------------------ | ------------------------------------------------------------ |
| `--color <color>`  | its color, such as #0a6cb0; empty for none                   |
| `--from-todo`      | a task with no status may move to it                         |
| `--after <status>` | a status a task may come from, repeatable; replaces the list |

## bp project-groups statuses update

Change a task status.

Shorter: `bp project-groups statuses edit`.

```sh
bp project-groups statuses update [options] <group> <status>
```

| Flag               | Does                                                         |
| ------------------ | ------------------------------------------------------------ |
| `--name <name>`    | the new name                                                 |
| `--color <color>`  | its color, such as #0a6cb0; empty for none                   |
| `--from-todo`      | a task with no status may move to it                         |
| `--after <status>` | a status a task may come from, repeatable; replaces the list |

## bp project-groups statuses rm

Delete a task status.

Shorter: `bp project-groups statuses remove`, `bp project-groups statuses delete`.

```sh
bp project-groups statuses rm [options] <group> <status>
```

## bp project-groups labels

Manage the label categories and their values.

Shorter: `bp project-groups lb`.

A label is a value of a category, written category::value (priority::high). A category is single-choice unless `--multiple`. A project uses its group’s categories too.

## bp project-groups labels list

List the label categories and their values.

Shorter: `bp project-groups labels ls`.

```sh
bp project-groups labels list [options] <group>
```

## bp project-groups labels add

Add a label category.

Shorter: `bp project-groups labels create`.

```sh
bp project-groups labels add [options] <group> <name> [value...]
```

| Flag                          | Does                                                          |
| ----------------------------- | ------------------------------------------------------------- |
| `--short <name>`              | a short name of 1 to 5 characters, shown where space is short |
| `--color <color>`             | its color, such as #0a6cb0                                    |
| `--description <description>` | its description                                               |
| `--multiple`                  | a task may have several of its values                         |
| `--priority <priority>`       | its priority, from 0 (shown first) to 5 (last)                |

## bp project-groups labels update

Change a label category.

Shorter: `bp project-groups labels edit`.

```sh
bp project-groups labels update [options] <group> <category>
```

| Flag                          | Does                                                          |
| ----------------------------- | ------------------------------------------------------------- |
| `--name <name>`               | the new name                                                  |
| `--short <name>`              | a short name of 1 to 5 characters, shown where space is short |
| `--color <color>`             | its color, such as #0a6cb0                                    |
| `--description <description>` | its description                                               |
| `--multiple`                  | a task may have several of its values                         |
| `--priority <priority>`       | its priority, from 0 (shown first) to 5 (last)                |

## bp project-groups labels rm

Delete a label category and its values.

Shorter: `bp project-groups labels remove`, `bp project-groups labels delete`.

```sh
bp project-groups labels rm [options] <group> <category>
```

## bp project-groups labels values

Manage the values of a label category.

Shorter: `bp project-groups labels v`.

## bp project-groups labels values add

Add a value to a label category.

Shorter: `bp project-groups labels values create`.

```sh
bp project-groups labels values add [options] <group> <category> <value>
```

| Flag                          | Does                                                          |
| ----------------------------- | ------------------------------------------------------------- |
| `--short <name>`              | a short name of 1 to 5 characters, shown where space is short |
| `--color <color>`             | its color, such as #0a6cb0                                    |
| `--description <description>` | its description                                               |

## bp project-groups labels values update

Change or move a value of a label category.

Shorter: `bp project-groups labels values edit`.

```sh
bp project-groups labels values update [options] <group> <category> <value>
```

| Flag                          | Does                                                          |
| ----------------------------- | ------------------------------------------------------------- |
| `--name <name>`               | the new name                                                  |
| `--position <position>`       | its new position in the category, from 0                      |
| `--short <name>`              | a short name of 1 to 5 characters, shown where space is short |
| `--color <color>`             | its color, such as #0a6cb0                                    |
| `--description <description>` | its description                                               |

## bp project-groups labels values rm

Delete a value of a label category.

Shorter: `bp project-groups labels values remove`, `bp project-groups labels values delete`.

```sh
bp project-groups labels values rm [options] <group> <category> <value>
```
