---
title: Fix a problem with bp
description: What the messages of bp mean, and what to do.
sidebar: { order: 17 }
---

Start here, whatever the problem:

```sh
bp doctor
```

It checks your setup, and says how to fix what is wrong next to each line.

## Installation

| You see                           | Why, and what to do                                                                                                              |
| --------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| **command not found: bp**         | The terminal doesn't know where `bp` is. Open a new terminal. If it still doesn't, see [Install bp](../install/#it-doesnt-work). |
| Tab offers nothing                | Completion isn't loaded, or you aren't signed in. See [completion](../install/#let-tab-finish-your-commands).                    |
| A new task isn't offered with Tab | `bp` remembers the lists for a minute. Wait a little, or type the number.                                                        |

## Sign-in

| You see                                        | Why, and what to do                                                                         |
| ---------------------------------------------- | ------------------------------------------------------------------------------------------- |
| **not signed in: run bp auth workspace…**      | [Sign in](../sign-in/).                                                                     |
| **the session of … ended**                     | Too long without use, or it was ended elsewhere. Sign in again.                             |
| **The code is wrong or has expired**           | Type its three groups again, or open the link again to get another one.                     |
| **no workspace … : see bp auth list**          | You never signed in to this one on this computer. `bp auth list` shows those you know.      |
| **… is not a BusyPeople address**              | There is a site there, but not BusyPeople. Check the address, in the web app's address bar. |
| **failed to reach …**                          | No network, a VPN is missing, or the address has a typo.                                    |
| **BP_TOKEN needs the workspace's address too** | In a script, also set `BP_WORKSPACE`.                                                       |

## Commands

| You see                                           | Why, and what to do                                                                             |
| ------------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| **bp has no command …: did you mean …?**          | The name has a typo: `bp` suggests the closest one.                                             |
| **bp tasks comments has no command 21…**          | This command holds others: say which one, such as `bp tasks comments list 21`.                  |
| **flag provided but not defined: …**              | This option doesn't exist here. Add `--help` to see those that do.                              |
| **expected arguments: …**                         | Something is missing, or a text of several words has no quotes around it.                       |
| **--due takes a day, such as 2026-12-31…**        | `bp` doesn't understand this date: see [Write a date](../first-steps/#write-a-date).            |
| **no task #…**, **no project …**, **no member …** | It doesn't exist, you can't see it, or it is in another workspace: check with `bp auth status`. |
| A name is refused because several things have it  | `bp` lists their IDs: use one.                                                                  |
| **this can't be undone: add --yes to go ahead**   | `bp` can't ask you, in a script for example. Add `--yes` if you are sure.                       |

## Screen

| You see                                                 | Why, and what to do                                                                                                           |
| ------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| Colors that are hard to read                            | `bp config set theme light`, or `dark`. Without any: `--no-color`.                                                            |
| Blurry images, or only their name                       | Your terminal can't draw them. `bp doctor` names some that can. `--no-images` removes them.                                   |
| IDs cut in the middle                                   | Add `-n` to the list.                                                                                                         |
| A view you can't leave                                  | Press `q`, or Esc, or Ctrl+C.                                                                                                 |
| An editor you can't leave                               | It is probably vi: type `:wq` then Enter to save, `:q!` to give up. Choose another one in the [preferences](../preferences/). |
| **an encrypted message, which this machine can't read** | See [Private chats](../private-chats/).                                                                                       |

## Is it a bug?

1. Run the command again with `--verbose`: it shows what the server answers.
2. Look for the same problem [on GitHub](https://github.com/busypeopleapp/cli/issues), or describe it there: the command, the message, and what `bp version` says.

> [!WARNING]
> Read what `--verbose` shows before you publish it. The token is hidden, but addresses, names and messages are not.

## Where to go next

- [Fix a problem](../../fix/find-the-problem/), in the web app
- [All the commands](../reference/)
