---
# Written by `pnpm commands` from the help of bp: don’t edit it.
title: 'bp presence'
description: 'See who is there, and set my status.'
editUrl: false
sidebar: { order: 22 }
---

See who is there, and set my status.

| Command                               | Does                                                        |
| ------------------------------------- | ----------------------------------------------------------- |
| [`bp presence get`](#bp-presence-get) | Show who is there: everyone connected, or the members given |
| [`bp presence set`](#bp-presence-set) | Set my status, in all my workspaces                         |

## bp presence get

Show who is there: everyone connected, or the members given.

```sh
bp presence get [options] [member...]
```

online, away, dnd (do not disturb) or offline. Someone idle on all their devices is away too.

## bp presence set

Set my status, in all my workspaces.

```sh
bp presence set [options] <online|away|dnd>
```

dnd is do not disturb. The status shows while I am connected, until I set online again; I am offline when no app of mine is connected.
