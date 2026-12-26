---
title: What is bp?
description: BusyPeople from a terminal, what you can do there, and whether it is for you.
sidebar: { order: 1 }
---

`bp` is BusyPeople without windows or buttons: you type what you want, and the answer appears below.

> [!NOTE]
> `bp` is available for macOS, Windows and Linux: [install it](../install/). Until version 1.0.0, its commands and their options can still change from one version to the next.

## What is a command line?

A **terminal** is a window where you type instead of clicking. It is called Terminal on macOS and Linux, and Windows Terminal or PowerShell on Windows. A **command** is the line you type there, then Enter. Think of ordering at a counter rather than picking from the shelves: you say exactly what you want, in a few words.

For example, this shows your open tasks:

```sh
bp tasks mine
```

```text
TASK  NAME                PROJECT   STATUS       DUE
#12   Plan the parking    open-day  to do        2026-12-21
#10   Order the badges    open-day  to do        2026-12-23
#6    Choose the caterer  open-day  In progress  2027-04-02
```

## Is it for you?

| You want to                                               | Use                                                       |
| --------------------------------------------------------- | --------------------------------------------------------- |
| Discover BusyPeople, or work with images and long pages   | The [web app](../../apps/web/)                            |
| Join a call                                               | The [web app](../../apps/web/): `bp` shows calls, no more |
| Stay in your terminal while you work                      | `bp`                                                      |
| Do the same thing for twenty tasks                        | `bp`                                                      |
| Have a script or a robot write in BusyPeople              | `bp`, see [Use bp in scripts](../scripts/)                |
| Let a coding agent such as Claude Code work in your tasks | `bp`, see [Give bp to a coding agent](../coding-agents/)  |

Both show the same workspace: a task created with `bp` appears at once in the web app.

## What it can do

- **Work:** [tasks and projects](../projects-and-tasks/), [pages and files](../pages-and-files/), [chats](../chats/), [calendar](../calendar/).
- **Keep up:** [your day, notifications, reminders and search](../your-day/).
- **Manage:** [your account](../your-account/), [a workspace](../manage-a-workspace/), [an instance](../administer-an-instance/).
- **Automate:** [scripts](../scripts/), and any route of the server's API.

You can do no more than in the web app: what you can't see or change there stays closed here too.

## Go further

- **Systems:** macOS, Windows and Linux, on Intel or AMD (amd64) and ARM (arm64) processors.
- **Languages:** English and French. `bp` takes the language of your system.
- **Several workspaces**, of several instances, at the same time: see [Sign in](../sign-in/#several-workspaces).
- **Open source:** its code is [on GitHub](https://github.com/busypeopleapp/cli), under the MIT license.
- **Third-party licenses:** `bp licences` shows the open source packages that `bp` and the server of your workspace are made with. Type to search, and press Enter to read the license of a package. `bp licences --cli` lists only those of `bp`, without any connection. See [`bp licences`](../reference/licences/).

## Where to go next

- [Install bp](../install/)
- [Sign in](../sign-in/)
- [Type your first commands](../first-steps/)
