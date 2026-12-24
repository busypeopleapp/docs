---
title: Tasks and projects with bp
description: List, create and move tasks from the terminal, use the kanban, and change many tasks at once.
sidebar: { order: 6 }
---

A [**task**](../../start/glossary/#task) is something to do. A [**project**](../../start/glossary/#project) gathers the tasks of one goal, and the people who work on it.

## Choose your project once

Most commands need to know the project. Say it each time with `--project open-day`, or once for all:

```sh
bp config set default-project open-day
```

The examples below suppose that you did.

## See the tasks

```sh
bp tasks mine                                   # mine, in every project
bp tasks list                                   # those of the project
bp tasks list --assignee karim@example.com      # Karim's
bp tasks list --status "In progress" --label priority::high
bp tasks list --due-before +7d                  # due within a week
bp tasks show 6 --comments                      # one of them, with its comments
```

Options add up: a task must match all of them. Done tasks are left out, unless you add `--completed`.

## Create and change a task

```sh
bp tasks create "Call the florist" --due tomorrow --assignee me --label priority::high
```

```text
task #21 created: Call the florist
```

`21` is its number: you need it for everything else.

| You want to                    | Type                                                     |
| ------------------------------ | -------------------------------------------------------- |
| Change it                      | `bp tasks update 21 --due +2w --add-label subject::food` |
| Write its description          | `bp tasks update 21 --editor`                            |
| Give it to someone else        | `bp tasks update 21 --assignee zoe@example.com`          |
| Remove its due date            | `bp tasks update 21 --due none`                          |
| Add a subtask                  | `bp tasks create "Choose the flowers" --parent 21`       |
| Comment on it                  | `bp tasks comment 21 --body "Ask for a delivery"`        |
| Move it to another status      | `bp tasks move 21 --status "In progress"`                |
| Complete it                    | `bp tasks done 21`, and `undone` to go back              |
| Close it without completing it | `bp tasks close 21`, and `reopen` to go back             |
| Put it away                    | `bp tasks archive 21`, and `unarchive` to go back        |
| Delete it, with its subtasks   | `bp tasks delete 21`: there is no way back               |

## Use the kanban

A [**kanban**](../../start/glossary/#kanban) shows the tasks as cards, in columns: one for each step of the work.

```sh
bp projects boards show open-day
```

![The kanban of the project Open day in a terminal: columns Todo, In progress, To check and Ready, and the keys at the bottom.](../../../../assets/screenshots/en/cli/board-light.webp)
![The kanban of the project Open day in a terminal: columns Todo, In progress, To check and Ready, and the keys at the bottom.](../../../../assets/screenshots/en/cli/board-dark.webp)

| Key                | Does                                              |
| ------------------ | ------------------------------------------------- |
| Arrows             | Select a card                                     |
| Shift and an arrow | Move the card: to the next column, or up and down |
| `1` to `9`         | Send the card to that column                      |
| Enter              | Open the task                                     |
| `m`                | Show more cards                                   |
| `q`                | Quit                                              |

A [board](../../projects/kanban-and-boards/) is a kanban with its own columns and filters. This one shows only your tasks of the current sprint:

```sh
bp projects boards create open-day "My week" --assignee me --sprint current
bp projects boards show open-day "My week"
```

Only you see it, unless an admin of the project adds `--shared`.

## Change many tasks at once

```sh
bp tasks batch 14 15 16 --due +2w --assignee zoe@example.com
bp tasks done 14 15 16
```

`batch` changes the assignee, the due date, the milestone and the sprint. `done`, `close` and `archive` also take several numbers.

## Follow a project

```sh
bp projects list --mine             # your projects
bp projects show open-day           # one of them, in short
bp projects activity open-day --since 7d   # what happened this week
bp milestones list                  # its milestones
bp sprints show                     # the current sprint and its tasks
bp projects calendar open-day       # its dates
```

## Set up a project

```sh
bp projects create "Book fair" --member karim@example.com --milestones
bp projects members add book-fair zoe@example.com
bp projects statuses add book-fair "To check" --from-todo
bp projects labels add book-fair priority high low
bp milestones create "Doors open" --due 2027-06-14 --project book-fair
```

As in the web app, creating a project takes a right: see [Create a project](../../projects/create-a-project/).

## An example

Every Monday, Alice prepares the week of the open day. She lists what is late with `bp tasks list --due-before today`. Three tasks can wait: `bp tasks batch 14 15 16 --due +1w`. She then opens the kanban, and sends two cards to **In progress** with the key `2`. It took a minute, without a click.

## Try it yourself

1. Create a task for yourself: `bp tasks create "Try bp" --assignee me --due tomorrow`. The other members of the project can see it.
2. Note its number, and type `bp tasks mine`: it is there.
3. Open the kanban, select the card, and move it with Shift and the arrows.
4. Delete it: `bp tasks delete` and its number, then `y`.

## Go further

- **Filter by labels:** `--labels "priority::high and not subject::[food, rooms]"`. The rules are those of the [filters](../../projects/filter-tasks/).
- **Without a status:** `--status todo` finds the tasks that have none, and `--assignee none` those that nobody has.
- **Allowed moves:** a [status](../../projects/task-statuses/) says from which others a task may come. `bp` refuses the rest, as the web app does.
- **Move a project** to another group with `bp projects move`: add `--dry-run` to read what would change, without changing anything.

## Where to go next

- [Use bp in scripts](../scripts/)
- Reference: [`bp tasks`](../reference/tasks/), [`bp projects`](../reference/projects/), [`bp milestones`](../reference/milestones/), [`bp sprints`](../reference/sprints/), [`bp project-groups`](../reference/project-groups/)
