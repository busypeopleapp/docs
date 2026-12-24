---
# Written by `pnpm commands` from the help of bp: don’t edit it.
title: 'bp projects'
description: 'Manage the projects.'
editUrl: false
sidebar: { order: 13 }
---

Manage the projects.

Shorter: `bp p`.

A project is named by its slug or id. Commands about one project’s tasks, milestones or boards take `--project`, or the default-project preference.

| Command                                                                 | Does                                                                             |
| ----------------------------------------------------------------------- | -------------------------------------------------------------------------------- |
| [`bp projects list`](#bp-projects-list)                                 | List the projects                                                                |
| [`bp projects show`](#bp-projects-show)                                 | Show a project: its details, members and sprints                                 |
| [`bp projects create`](#bp-projects-create)                             | Create a project                                                                 |
| [`bp projects update`](#bp-projects-update)                             | Change a project                                                                 |
| [`bp projects delete`](#bp-projects-delete)                             | Delete a project, its tasks, milestones and boards; workspace admins only        |
| [`bp projects archive`](#bp-projects-archive)                           | Archive a project: it becomes read-only and leaves the lists                     |
| [`bp projects unarchive`](#bp-projects-unarchive)                       | Bring an archived project back                                                   |
| [`bp projects favorite`](#bp-projects-favorite)                         | Add a project to my favorites                                                    |
| [`bp projects unfavorite`](#bp-projects-unfavorite)                     | Remove a project from my favorites                                               |
| [`bp projects move`](#bp-projects-move)                                 | Move a project to a group, or out of its group with none                         |
| [`bp projects members`](#bp-projects-members)                           | Manage the members of a project                                                  |
| [`bp projects members list`](#bp-projects-members-list)                 | List the members of a project                                                    |
| [`bp projects members add`](#bp-projects-members-add)                   | Add members to a project                                                         |
| [`bp projects members rm`](#bp-projects-members-rm)                     | Remove members from a project; those its group gives stay                        |
| [`bp projects admins`](#bp-projects-admins)                             | Grant or take back the admin role of a project                                   |
| [`bp projects admins add`](#bp-projects-admins-add)                     | Make members admins of a project                                                 |
| [`bp projects admins rm`](#bp-projects-admins-rm)                       | Take back the admin role of members of a project; they stay members              |
| [`bp projects activity`](#bp-projects-activity)                         | Show what happened in a project, newest first                                    |
| [`bp projects boards`](#bp-projects-boards)                             | Manage the boards of a project, and show them as a kanban                        |
| [`bp projects boards list`](#bp-projects-boards-list)                   | List my boards and the shared boards of a project                                |
| [`bp projects boards show`](#bp-projects-boards-show)                   | Show a board as a kanban: move cards with keys                                   |
| [`bp projects boards create`](#bp-projects-boards-create)               | Create a board                                                                   |
| [`bp projects boards update`](#bp-projects-boards-update)               | Change a board                                                                   |
| [`bp projects boards delete`](#bp-projects-boards-delete)               | Delete a board; its tasks stay                                                   |
| [`bp projects statuses`](#bp-projects-statuses)                         | Manage the task statuses                                                         |
| [`bp projects statuses list`](#bp-projects-statuses-list)               | List the task statuses                                                           |
| [`bp projects statuses add`](#bp-projects-statuses-add)                 | Add a task status                                                                |
| [`bp projects statuses update`](#bp-projects-statuses-update)           | Change a task status                                                             |
| [`bp projects statuses rm`](#bp-projects-statuses-rm)                   | Delete a task status                                                             |
| [`bp projects statuses inherit`](#bp-projects-statuses-inherit)         | Use the group’s task statuses (on), or a copy of them as the project’s own (off) |
| [`bp projects labels`](#bp-projects-labels)                             | Manage the label categories and their values                                     |
| [`bp projects labels list`](#bp-projects-labels-list)                   | List the label categories and their values                                       |
| [`bp projects labels add`](#bp-projects-labels-add)                     | Add a label category                                                             |
| [`bp projects labels update`](#bp-projects-labels-update)               | Change a label category                                                          |
| [`bp projects labels rm`](#bp-projects-labels-rm)                       | Delete a label category and its values                                           |
| [`bp projects labels values`](#bp-projects-labels-values)               | Manage the values of a label category                                            |
| [`bp projects labels values add`](#bp-projects-labels-values-add)       | Add a value to a label category                                                  |
| [`bp projects labels values update`](#bp-projects-labels-values-update) | Change or move a value of a label category                                       |
| [`bp projects labels values rm`](#bp-projects-labels-values-rm)         | Delete a value of a label category                                               |
| [`bp projects read-first`](#bp-projects-read-first)                     | Manage the pages to read first in a project                                      |
| [`bp projects read-first list`](#bp-projects-read-first-list)           | List the pages to read first, in order                                           |
| [`bp projects read-first pin`](#bp-projects-read-first-pin)             | Pin pages to read first, after the others                                        |
| [`bp projects read-first unpin`](#bp-projects-read-first-unpin)         | Unpin pages to read first                                                        |
| [`bp projects read-first order`](#bp-projects-read-first-order)         | Put pinned pages first, in this order; the others follow                         |
| [`bp projects calendar`](#bp-projects-calendar)                         | Show a project’s calendar: due dates of tasks and milestones, and sprints        |
| [`bp projects feed`](#bp-projects-feed)                                 | Manage the iCal feed of a project’s calendar                                     |
| [`bp projects feed show`](#bp-projects-feed-show)                       | Say whether the project has a feed, and when an app last read it                 |
| [`bp projects feed create`](#bp-projects-feed-create)                   | Make a feed and print its secret URL, which ends the previous one                |
| [`bp projects feed revoke`](#bp-projects-feed-revoke)                   | End the feed: apps subscribed to it stop getting the calendar                    |

## bp projects list

List the projects.

Shorter: `bp projects ls`.

```sh
bp projects list [options]
```

| Flag                   | Does                                                                  |
| ---------------------- | --------------------------------------------------------------------- |
| `--limit, -L <number>` | shows at most this number of items (default: 30)                      |
| `--all`                | shows every item, fetching all the pages                              |
| `--mine, -m`           | only my projects: favorites first, then the most recently active      |
| `--favorites, -f`      | only my favorite projects                                             |
| `--group, -g <group>`  | only the projects of this group, or none for those in no group        |
| `--archived <value>`   | archived projects: hide (the default), show or only (default: "hide") |
| `--search, -s <words>` | only the projects whose name holds these words                        |

## bp projects show

Show a project: its details, members and sprints.

```sh
bp projects show [options] <project>
```

| Flag        | Does                                           |
| ----------- | ---------------------------------------------- |
| `--web, -W` | opens it in the browser rather than showing it |

## bp projects create

Create a project.

Shorter: `bp projects add`.

```sh
bp projects create [options] <name>
```

The server makes its slug from the name; `bp p update` `--slug` changes it. Outside a group, workspace admins create projects; in a group, its admins too. `--sprints` needs the three sprint settings.

| Flag                          | Does                                                                                   |
| ----------------------------- | -------------------------------------------------------------------------------------- |
| `--group, -g <group>`         | the project group to create it in: its members, admins and labels become the project’s |
| `--admin <member>`            | a member to make an admin, repeatable                                                  |
| `--member <member>`           | a member to add, repeatable                                                            |
| `--description <description>` | its description; empty removes it                                                      |
| `--icon <name>`               | its Lucide icon name, such as folder; empty removes it                                 |
| `--private`                   | seen only by its members, or open with `--private=false`                               |
| `--milestones`                | milestones on, or off with `--milestones=false`                                        |
| `--sprints`                   | sprints on, or off with `--sprints=false`                                              |
| `--sprint-start-day <day>`    | the day of the week sprints start on, such as monday                                   |
| `--sprint-length <days>`      | the length of a sprint, in days (1 to 365)                                             |
| `--sprint-begin <YYYY-MM-DD>` | the first day of sprint 1 (YYYY-MM-DD), on the start day                               |

## bp projects update

Change a project.

Shorter: `bp projects edit`.

```sh
bp projects update [options] <project>
```

Only the flags given change. Turning milestones or sprints off hides them without deleting anything; a new sprint length or first day moves the dates of every sprint. `bp p move` changes its group.

| Flag                          | Does                                                     |
| ----------------------------- | -------------------------------------------------------- |
| `--name <name>`               | the new name                                             |
| `--slug <slug>`               | the new slug: lowercase letters, digits and hyphens      |
| `--description <description>` | its description; empty removes it                        |
| `--icon <name>`               | its Lucide icon name, such as folder; empty removes it   |
| `--private`                   | seen only by its members, or open with `--private=false` |
| `--milestones`                | milestones on, or off with `--milestones=false`          |
| `--sprints`                   | sprints on, or off with `--sprints=false`                |
| `--sprint-start-day <day>`    | the day of the week sprints start on, such as monday     |
| `--sprint-length <days>`      | the length of a sprint, in days (1 to 365)               |
| `--sprint-begin <YYYY-MM-DD>` | the first day of sprint 1 (YYYY-MM-DD), on the start day |

## bp projects delete

Delete a project, its tasks, milestones and boards; workspace admins only.

Shorter: `bp projects rm`.

```sh
bp projects delete [options] <project>
```

## bp projects archive

Archive a project: it becomes read-only and leaves the lists.

```sh
bp projects archive [options] <project>
```

## bp projects unarchive

Bring an archived project back.

```sh
bp projects unarchive [options] <project>
```

## bp projects favorite

Add a project to my favorites.

Shorter: `bp projects fav`.

```sh
bp projects favorite [options] <project>
```

## bp projects unfavorite

Remove a project from my favorites.

Shorter: `bp projects unfav`.

```sh
bp projects unfavorite [options] <project>
```

## bp projects move

Move a project to a group, or out of its group with none.

Shorter: `bp projects mv`.

```sh
bp projects move [options] <project> <group|none>
```

bp checks the move first and says what it changes: who joins or leaves the project, the label categories matched or copied, the task statuses copied or replaced. It asks before anyone or anything is lost (`--yes` in plain and JSON modes); `--dry-run` only says. Label conflicts stop the move (exit 6).

| Flag        | Does                          |
| ----------- | ----------------------------- |
| `--dry-run` | only say what it would change |

## bp projects members

Manage the members of a project.

Shorter: `bp projects m`.

A project’s members are its own and those of its group. Removing a member, or the admin role, is refused while only the group gives it: change the group’s (`bp pg members`).

## bp projects members list

List the members of a project.

Shorter: `bp projects members ls`.

```sh
bp projects members list [options] <project>
```

| Flag                   | Does                                                                          |
| ---------------------- | ----------------------------------------------------------------------------- |
| `--limit, -L <number>` | shows at most this number of items (default: 30)                              |
| `--all`                | shows every item, fetching all the pages                                      |
| `--admins`             | only the admins of the project                                                |
| `--source <value>`     | only the project’s own members (project), or its group’s (group)              |
| `--search, -s <words>` | only the members whose names or email hold these words (3 characters or more) |

## bp projects members add

Add members to a project.

```sh
bp projects members add [options] <project> <member>...
```

## bp projects members rm

Remove members from a project; those its group gives stay.

Shorter: `bp projects members remove`.

```sh
bp projects members rm [options] <project> <member>...
```

## bp projects admins

Grant or take back the admin role of a project.

Granting the admin role makes the member a member of the project first if needed; taking it back leaves them a member. `bp p members ls` `--admins` lists them.

## bp projects admins add

Make members admins of a project.

```sh
bp projects admins add [options] <project> <member>...
```

## bp projects admins rm

Take back the admin role of members of a project; they stay members.

Shorter: `bp projects admins remove`.

```sh
bp projects admins rm [options] <project> <member>...
```

## bp projects activity

Show what happened in a project, newest first.

Shorter: `bp projects act`.

```sh
bp projects activity [options] <project>
```

| Flag                   | Does                                                              |
| ---------------------- | ----------------------------------------------------------------- |
| `--limit, -L <number>` | shows at most this number of items (default: 30)                  |
| `--all`                | shows every item, fetching all the pages                          |
| `--since <time>`       | only what happened since this time: 7d, yesterday, 2026-12-01...  |
| `--subject <kind>`     | only what is about this kind of thing: task, milestone, member... |

## bp projects boards

Manage the boards of a project, and show them as a kanban.

Shorter: `bp projects b`.

A board is a kanban of the project’s tasks: Todo (tasks without a status), its status columns, then Completed, with filters on assignees, milestones, sprints and labels. Boards are mine, or shared with every member by an admin. A board is named by its slug, name or id.

## bp projects boards list

List my boards and the shared boards of a project.

Shorter: `bp projects boards ls`.

```sh
bp projects boards list [options] <project>
```

## bp projects boards show

Show a board as a kanban: move cards with keys.

```sh
bp projects boards show [options] <project> [board]
```

Without a board, shows every open task of the project, Todo then every status then Completed. In interactive mode, the arrows select a card, Shift with them (or H, J, K, L) moves it to the next column or up and down its own, 1 to 9 move it to that column, Enter shows it, m shows more, r reloads. Otherwise, lists the cards column by column, `--limit` of each.

| Flag                   | Does                                             |
| ---------------------- | ------------------------------------------------ |
| `--limit, -L <number>` | shows at most this number of items (default: 30) |
| `--all`                | shows every item, fetching all the pages         |

## bp projects boards create

Create a board.

Shorter: `bp projects boards add`.

```sh
bp projects boards create [options] <project> <name>
```

Without `--status`, the board has a column for every status. `--shared` shows it to every member of the project: project admins only.

| Flag                      | Does                                                                        |
| ------------------------- | --------------------------------------------------------------------------- |
| `--shared`                | shows it to every member of the project                                     |
| `--status <status>`       | a status column, repeatable, in order; every status without                 |
| `--todo`                  | shows the Todo column first (`--todo=false` hides it)                       |
| `--completed`             | shows the Completed column last                                             |
| `--archived`              | shows archived tasks too                                                    |
| `--assignee <member>`     | only the tasks of this member, repeatable                                   |
| `--milestone <milestone>` | only the tasks of this milestone, repeatable                                |
| `--sprint <sprint>`       | only the tasks of this sprint: a number, repeatable, or current             |
| `--labels <filter>`       | only the tasks matching this label filter: priority::high and not area::api |

## bp projects boards update

Change a board.

Shorter: `bp projects boards edit`.

```sh
bp projects boards update [options] <project> <board>
```

Only the flags given change; a list flag replaces the list, none empties it (every status for `--status`). The owner of the board changes it, and project admins.

| Flag                      | Does                                                                        |
| ------------------------- | --------------------------------------------------------------------------- |
| `--name <name>`           | its new name                                                                |
| `--slug <slug>`           | its new slug, unique in the project                                         |
| `--shared`                | shows it to every member of the project                                     |
| `--status <status>`       | a status column, repeatable, in order; every status without                 |
| `--todo`                  | shows the Todo column first (`--todo=false` hides it)                       |
| `--completed`             | shows the Completed column last                                             |
| `--archived`              | shows archived tasks too                                                    |
| `--assignee <member>`     | only the tasks of this member, repeatable                                   |
| `--milestone <milestone>` | only the tasks of this milestone, repeatable                                |
| `--sprint <sprint>`       | only the tasks of this sprint: a number, repeatable, or current             |
| `--labels <filter>`       | only the tasks matching this label filter: priority::high and not area::api |

## bp projects boards delete

Delete a board; its tasks stay.

Shorter: `bp projects boards rm`.

```sh
bp projects boards delete [options] <project> <board>
```

## bp projects statuses

Manage the task statuses.

Shorter: `bp projects st`.

A task with no status is to do. Each status says which statuses a task may come from: `--from-todo` for a task with no status, `--after` for the others.

## bp projects statuses list

List the task statuses.

Shorter: `bp projects statuses ls`.

```sh
bp projects statuses list [options] <project>
```

## bp projects statuses add

Add a task status.

Shorter: `bp projects statuses create`.

```sh
bp projects statuses add [options] <project> <name>
```

| Flag               | Does                                                         |
| ------------------ | ------------------------------------------------------------ |
| `--color <color>`  | its color, such as #0a6cb0; empty for none                   |
| `--from-todo`      | a task with no status may move to it                         |
| `--after <status>` | a status a task may come from, repeatable; replaces the list |

## bp projects statuses update

Change a task status.

Shorter: `bp projects statuses edit`.

```sh
bp projects statuses update [options] <project> <status>
```

| Flag               | Does                                                         |
| ------------------ | ------------------------------------------------------------ |
| `--name <name>`    | the new name                                                 |
| `--color <color>`  | its color, such as #0a6cb0; empty for none                   |
| `--from-todo`      | a task with no status may move to it                         |
| `--after <status>` | a status a task may come from, repeatable; replaces the list |

## bp projects statuses rm

Delete a task status.

Shorter: `bp projects statuses remove`, `bp projects statuses delete`.

```sh
bp projects statuses rm [options] <project> <status>
```

## bp projects statuses inherit

Use the group’s task statuses (on), or a copy of them as the project’s own (off).

```sh
bp projects statuses inherit [options] <project> <on|off>
```

On, the project’s own statuses go and its tasks in one go back to to do: bp says which first and asks (`--yes` in plain and JSON modes). Off, the project keeps a copy of the group’s statuses; no task changes. `--dry-run` only says.

| Flag        | Does                          |
| ----------- | ----------------------------- |
| `--dry-run` | only say what it would change |

## bp projects labels

Manage the label categories and their values.

Shorter: `bp projects lb`.

A label is a value of a category, written category::value (priority::high). A category is single-choice unless `--multiple`. A project uses its group’s categories too.

## bp projects labels list

List the label categories and their values.

Shorter: `bp projects labels ls`.

```sh
bp projects labels list [options] <project>
```

## bp projects labels add

Add a label category.

Shorter: `bp projects labels create`.

```sh
bp projects labels add [options] <project> <name> [value...]
```

| Flag                          | Does                                                          |
| ----------------------------- | ------------------------------------------------------------- |
| `--short <name>`              | a short name of 1 to 5 characters, shown where space is short |
| `--color <color>`             | its color, such as #0a6cb0                                    |
| `--description <description>` | its description                                               |
| `--multiple`                  | a task may have several of its values                         |
| `--priority <priority>`       | its priority, from 0 (shown first) to 5 (last)                |

## bp projects labels update

Change a label category.

Shorter: `bp projects labels edit`.

```sh
bp projects labels update [options] <project> <category>
```

| Flag                          | Does                                                          |
| ----------------------------- | ------------------------------------------------------------- |
| `--name <name>`               | the new name                                                  |
| `--short <name>`              | a short name of 1 to 5 characters, shown where space is short |
| `--color <color>`             | its color, such as #0a6cb0                                    |
| `--description <description>` | its description                                               |
| `--multiple`                  | a task may have several of its values                         |
| `--priority <priority>`       | its priority, from 0 (shown first) to 5 (last)                |

## bp projects labels rm

Delete a label category and its values.

Shorter: `bp projects labels remove`, `bp projects labels delete`.

```sh
bp projects labels rm [options] <project> <category>
```

## bp projects labels values

Manage the values of a label category.

Shorter: `bp projects labels v`.

## bp projects labels values add

Add a value to a label category.

Shorter: `bp projects labels values create`.

```sh
bp projects labels values add [options] <project> <category> <value>
```

| Flag                          | Does                                                          |
| ----------------------------- | ------------------------------------------------------------- |
| `--short <name>`              | a short name of 1 to 5 characters, shown where space is short |
| `--color <color>`             | its color, such as #0a6cb0                                    |
| `--description <description>` | its description                                               |

## bp projects labels values update

Change or move a value of a label category.

Shorter: `bp projects labels values edit`.

```sh
bp projects labels values update [options] <project> <category> <value>
```

| Flag                          | Does                                                          |
| ----------------------------- | ------------------------------------------------------------- |
| `--name <name>`               | the new name                                                  |
| `--position <position>`       | its new position in the category, from 0                      |
| `--short <name>`              | a short name of 1 to 5 characters, shown where space is short |
| `--color <color>`             | its color, such as #0a6cb0                                    |
| `--description <description>` | its description                                               |

## bp projects labels values rm

Delete a value of a label category.

Shorter: `bp projects labels values remove`, `bp projects labels values delete`.

```sh
bp projects labels values rm [options] <project> <category> <value>
```

## bp projects read-first

Manage the pages to read first in a project.

Shorter: `bp projects rf`.

Pages to read first are pinned on the project’s home, in order. pin takes page ids; unpin and order take pinned pages by name or id.

## bp projects read-first list

List the pages to read first, in order.

Shorter: `bp projects read-first ls`.

```sh
bp projects read-first list [options] <project>
```

## bp projects read-first pin

Pin pages to read first, after the others.

```sh
bp projects read-first pin [options] <project> <page id>...
```

## bp projects read-first unpin

Unpin pages to read first.

```sh
bp projects read-first unpin [options] <project> <page>...
```

## bp projects read-first order

Put pinned pages first, in this order; the others follow.

```sh
bp projects read-first order [options] <project> <page>...
```

## bp projects calendar

Show a project’s calendar: due dates of tasks and milestones, and sprints.

Shorter: `bp projects cal`.

```sh
bp projects calendar [options] <project>
```

| Flag           | Does                                                                     |
| -------------- | ------------------------------------------------------------------------ |
| `--from <day>` | from this day: today (the default), 2026-12-01, -7d...                   |
| `--to <day>`   | up to this day, excluded: 30 days after `--from` by default, 366 at most |

## bp projects feed

Manage the iCal feed of a project’s calendar.

A calendar app subscribes to the feed’s secret URL, given only when the feed is made: create makes a new one and ends the previous URL; revoke ends it.

## bp projects feed show

Say whether the project has a feed, and when an app last read it.

```sh
bp projects feed show [options] <project>
```

## bp projects feed create

Make a feed and print its secret URL, which ends the previous one.

```sh
bp projects feed create [options] <project>
```

## bp projects feed revoke

End the feed: apps subscribed to it stop getting the calendar.

```sh
bp projects feed revoke [options] <project>
```
