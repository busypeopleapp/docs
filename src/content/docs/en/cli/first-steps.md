---
title: Type your first commands
description: How a command is built, how to name a task or a person, how to write a date, and how to get help.
sidebar: { order: 4 }
---

All the commands of `bp` are built the same way. Once you know one, you can guess the others.

## How a command is built

```sh
bp tasks create "Call the florist" --due tomorrow --assignee me
```

| Part                           | What it is                                                                   |
| ------------------------------ | ---------------------------------------------------------------------------- |
| `bp`                           | The app                                                                      |
| `tasks`                        | What it is about: tasks, projects, docs, chats, events…                      |
| `create`                       | What to do: list, show, create, update, delete…                              |
| `"Call the florist"`           | On what. Put text of several words **between quotes**                        |
| `--due tomorrow --assignee me` | **Options**, in any order: they start with two dashes, and most take a value |

**Shorter:** many names have a short form. `bp t ls` is `bp tasks list`, and `-a` is `--assignee`. This help writes the long names, easier to read. The [reference](../reference/) gives the short ones.

## Get help

Add `--help` to any command, even an unfinished one:

```sh
bp --help                # everything bp can do
bp tasks --help          # everything about tasks
bp tasks create --help   # this command and its options
```

You can also press Tab, once [completion](../install/#let-tab-finish-your-commands) is on.

## Name things

| Thing               | How to write it                                                      | Example                               |
| ------------------- | -------------------------------------------------------------------- | ------------------------------------- |
| Task                | Its number                                                           | `124`                                 |
| Project             | Its short name in the address, that `bp projects list` shows as SLUG | `open-day`                            |
| Person              | `me`, their email, or their name                                     | `karim@example.com`, `"Karim Benali"` |
| Page or folder      | Its path from the top folder, in capitals or not                     | `"Suppliers/Shopping list"`           |
| Channel or group    | Its name                                                             | `general`, `"Open day"`               |
| Direct chat         | `@` and the person's email                                           | `@karim@example.com`                  |
| Status or milestone | Its name                                                             | `"In progress"`                       |
| Label               | Its category, `::`, its value                                        | `priority::high`                      |
| Anything else       | Its ID, a long number: see below                                     |                                       |

**To see the IDs,** add `-n` to the list: `bp -n reminders list`. The full screen lists hide them or cut them.

> [!TIP]
> Don't write `#124` without quotes: for a terminal, `#` starts a comment, and what follows is ignored. `124` is enough.

## Write a date

Write dates in English or in French, whatever the language of `bp`: `tomorrow` or `demain`.

| For                                       | You can write                                                                            |
| ----------------------------------------- | ---------------------------------------------------------------------------------------- |
| A day: due date of a task, of a milestone | `2026-12-31`, `today`, `tomorrow`, `friday`, `+3d` (in three days), `+2w` (in two weeks) |
| A moment: event, reminder, end of a poll  | `"tomorrow 9:00"`, `friday`, `"friday 14:00"`, `17:30`, `"in 2h"`, `"2026-12-24 08:00"`  |
| Since when: messages, activity            | `2h`, `3d`, `7d`, `yesterday`, `monday`, `2026-12-01`                                    |

The name of a day means the next one, or the last one after "since".

## Work full screen

Some commands open a view that takes the whole terminal: the kanban, the agenda, the chats, and any list too long for the window. The keys are at the bottom. Most views share these:

| Key      | Does                                                  |
| -------- | ----------------------------------------------------- |
| ↑ and ↓  | Select a line                                         |
| Enter    | Open it                                               |
| `/`      | Keep only the lines with the words typed              |
| `s`, `r` | In a list, sort by the next column, reverse the order |
| `q`      | Quit                                                  |

You prefer plain text, that stays in the terminal? Add `-n`: `bp -n tasks mine`.

## When bp asks first

Before deleting something for good, `bp` asks. Answer with `y`, or add `--yes` to say it in advance.

## Try it yourself

1. Type `bp home`. You see what waits for you.
2. Type `bp projects list --mine`, and note the SLUG of a project.
3. Type `bp projects boards show` and this name. Its kanban opens. Press `q` to leave.
4. Set a reminder that only you see: `bp reminders add "in 2h" Drink some water`.
5. Type `bp reminders list`. Your reminder is there. Select it and press `d`: it is done, and won't be sent. Press `q` to leave.

## Go further

- **See more lines:** lists stop at 30. Add `--limit 100`, or `--all`.
- **Write a long text:** `--editor` opens your text editor. Save and close it, and `bp` sends the text. To choose which one, see [Preferences](../preferences/).
- **Markdown:** descriptions, pages and messages take [Markdown](../../documents/import-and-export/): `**bold**`, `- [ ] a box to tick`.
- **Nothing on the command line?** In a terminal, many commands open a small form when you leave out what they need: try `bp events create`.
- **Language:** `bp --lang fr` for one command. Without it, `bp` takes the language of your system.

## Where to go next

- [Your day](../your-day/)
- [Tasks and projects](../projects-and-tasks/)
- [All the commands](../reference/)
