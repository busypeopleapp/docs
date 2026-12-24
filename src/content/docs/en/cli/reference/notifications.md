---
# Written by `pnpm commands` from the help of bp: don’t edit it.
title: 'bp notifications'
description: 'My inbox: what happened that concerns me.'
editUrl: false
sidebar: { order: 5 }
---

My inbox: what happened that concerns me.

Shorter: `bp n`, `bp inbox`.

| Command                                                     | Does                                           |
| ----------------------------------------------------------- | ---------------------------------------------- |
| [`bp notifications list`](#bp-notifications-list)           | List my notifications, newest first            |
| [`bp notifications watch`](#bp-notifications-watch)         | Print my new notifications as they come        |
| [`bp notifications count`](#bp-notifications-count)         | Count my unread notifications                  |
| [`bp notifications read`](#bp-notifications-read)           | Mark notifications read                        |
| [`bp notifications email`](#bp-notifications-email)         | The email digest of my unread notifications    |
| [`bp notifications email get`](#bp-notifications-email-get) | Show how my unread notifications are emailed   |
| [`bp notifications email set`](#bp-notifications-email-set) | Change how my unread notifications are emailed |

## bp notifications list

List my notifications, newest first.

Shorter: `bp notifications ls`.

```sh
bp notifications list [options]
```

In interactive mode, Enter opens what a notification is about (a page, a task) and marks it read, q goes back to the list, and c copies the bp command that shows it.

| Flag                   | Does                                             |
| ---------------------- | ------------------------------------------------ |
| `--unread, -u`         | only the unread ones                             |
| `--limit, -L <number>` | shows at most this number of items (default: 30) |
| `--all`                | shows every item, fetching all the pages         |

## bp notifications watch

Print my new notifications as they come.

Shorter: `bp notifications w`.

```sh
bp notifications watch [options]
```

Until Ctrl+C, the oldest first; those already there are left to `bp n ls`. Watching marks nothing read. For scripts, use it with `--jsonl`.

## bp notifications count

Count my unread notifications.

```sh
bp notifications count [options]
```

## bp notifications read

Mark notifications read.

```sh
bp notifications read [options] [notification id...]
```

Marks the notifications given read, by their id as `bp n ls` `--json` shows it, or all of them with `--all`.

| Flag    | Does                          |
| ------- | ----------------------------- |
| `--all` | marks every notification read |

## bp notifications email

The email digest of my unread notifications.

daily sends one email a day at a time of yours (08:00 by default); batched sends up to a number of emails a day (4 by default), none while you are online; off sends none.

## bp notifications email get

Show how my unread notifications are emailed.

Shorter: `bp notifications email show`.

```sh
bp notifications email get [options]
```

## bp notifications email set

Change how my unread notifications are emailed.

```sh
bp notifications email set [options]
```

| Flag              | Does                                                |
| ----------------- | --------------------------------------------------- |
| `--digest <mode>` | the digest’s mode: daily, batched or off            |
| `--at <HH:MM>`    | when the daily email goes, as HH:MM in my time zone |
| `--per-day <day>` | the most batched emails a day, 1 to 24              |
