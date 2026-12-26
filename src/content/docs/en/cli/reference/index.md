---
# Written by `pnpm commands` from the help of bp: don’t edit it.
title: 'All the commands'
description: 'Every command of bp, the BusyPeople command line app, and the flags they all take.'
editUrl: false
sidebar: { order: 1 }
---

Every command of `bp`, with a page for each: how to type it, and its flags. `bp <command> --help` says the same in your terminal, for the version you have.

| Command                                              | Does                                                                                                                  |
| ---------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------- |
| [`bp version`](./version/)                           | Print the version of bp                                                                                               |
| [`bp auth`](./auth/), `a`                            | Sign in to workspaces and manage their sessions                                                                       |
| [`bp home`](./home/), `h`                            | What needs me, my tasks and my next events                                                                            |
| [`bp notifications`](./notifications/), `n`, `inbox` | My inbox: what happened that concerns me                                                                              |
| [`bp reminders`](./reminders/), `rem`                | My reminders, and those I set for others                                                                              |
| [`bp search`](./search/), `s`                        | Search tasks, pages and messages together                                                                             |
| [`bp open`](./open/), `o`                            | Open a task, page, project, chat or event in the browser                                                              |
| [`bp docs`](./docs/), `d`                            | Read and write the pages                                                                                              |
| [`bp folders`](./folders/), `fd`                     | Create and arrange the folders of the pages                                                                           |
| [`bp files`](./files/), `f`                          | List, upload and download the files of the workspace                                                                  |
| [`bp project-groups`](./project-groups/), `pg`       | Manage the project groups                                                                                             |
| [`bp projects`](./projects/), `p`                    | Manage the projects                                                                                                   |
| [`bp milestones`](./milestones/), `ms`               | Manage the milestones of a project                                                                                    |
| [`bp sprints`](./sprints/), `sp`                     | Show and close the sprints of a project                                                                               |
| [`bp tasks`](./tasks/), `t`                          | Manage the tasks of the projects                                                                                      |
| [`bp chat`](./chat/), `c`                            | Chat full screen: my chats, their messages and threads, live                                                          |
| [`bp chats`](./chats/), `ch`                         | List and manage the chats: channels, groups, topics and direct chats                                                  |
| [`bp messages`](./messages/), `msg`                  | Read, follow, send and search the messages of the chats                                                               |
| [`bp poll`](./poll/)                                 | Create polls in the chats, vote on them and close them                                                                |
| [`bp calls`](./calls/)                               | See the calls of the chats, end them, invite guests                                                                   |
| [`bp presence`](./presence/)                         | See who is there, and set my status                                                                                   |
| [`bp calendar`](./calendar/), `cal`                  | My agenda, and the calendars                                                                                          |
| [`bp events`](./events/), `ev`                       | The events of the calendars, and my invitations                                                                       |
| [`bp me`](./me/)                                     | Show my profile, and manage my account: password, second factors, sessions, apps, data                                |
| [`bp e2ee`](./e2ee/), `enc`                          | End-to-end encryption: this machine, my other devices, the key backup, verified people                                |
| [`bp workspace`](./workspace/), `wsp`                | Manage the workspace                                                                                                  |
| [`bp members`](./members/), `mb`                     | List the members of the workspace, invite, change and remove them                                                     |
| [`bp groups`](./groups/), `g`                        | List the groups of members, and manage them                                                                           |
| [`bp guests`](./guests/)                             | List the guests of the workspace, and revoke them                                                                     |
| [`bp integrations`](./integrations/), `int`          | List the integrations of the workspace, add and manage them                                                           |
| [`bp admin`](./admin/), `adm`                        | Administer an instance: its workspaces, its users, its plans, its storages, its settings and the servers of its calls |
| [`bp config`](./config/), `cfg`                      | Read and change the preferences of config.toml                                                                        |
| [`bp alias`](./alias/)                               | Manage your shortcuts of bp commands                                                                                  |
| [`bp api`](./api/)                                   | Call any route of the API                                                                                             |
| [`bp doctor`](./doctor/)                             | Check the setup of bp: config, sessions, servers, completion, terminal, editor                                        |
| [`bp skill`](./skill/), `sk`                         | Install the `bp skill` for coding agents (Claude Code, Codex, Cursor...)                                              |
| [`bp licences`](./licences/), `licenses`             | The packages BusyPeople is made with, and their licenses                                                              |
| [`bp completion`](./completion/)                     | Print the completion script of a shell (bash, zsh, fish, pwsh)                                                        |

## Flags of every command

A variable between brackets, such as `[$BP_WORKSPACE]`, gives the flag its value when you don’t type it.

| Flag                          | Does                                                                                              |
| ----------------------------- | ------------------------------------------------------------------------------------------------- |
| `--workspace, -w <workspace>` | workspace to use for this command, instead of the current one `[$BP_WORKSPACE]`                   |
| `--config-dir <folder>`       | config and tokens folder (default ~/.config/busypeople) `[$BP_CONFIG_DIR]`                        |
| `--json`                      | JSON output; implies `--non-interactive`                                                          |
| `--jq <expression>`           | filters the JSON output with a jq expression; implies `--json`                                    |
| `--jsonl`                     | JSON Lines output, one object per line as soon as it arrives; implies `--non-interactive`         |
| `--non-interactive, -n`       | no UI, no prompts, plain text `[$BP_NON_INTERACTIVE]`                                             |
| `--verbose, -v`               | requests and answers with their headers, debug logs (stderr) `[$BP_VERBOSE]`                      |
| `--quiet, -q`                 | only the essential output (ids, no headers)                                                       |
| `--yes, -y`                   | answers yes to confirmations                                                                      |
| `--no-color`                  | no colors (`NO_COLOR` is honored too)                                                             |
| `--lang <language>`           | language of bp (en, fr); `LC_ALL`, `LC_MESSAGES`, LANG otherwise                                  |
| `--no-images`                 | text placeholders instead of images `[$BP_NO_IMAGES]`                                             |
| `--timeout <duration>`        | request timeout, as a duration (45s, 2m) (default: 30s) `[$BP_TIMEOUT]`                           |
| `--device-name <name>`        | name of this machine in my sessions (default: its host name); none sends none `[$BP_DEVICE_NAME]` |
| `--version`                   | prints the version of bp                                                                          |
