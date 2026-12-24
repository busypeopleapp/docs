---
# Written by `pnpm commands` from the help of bp: don’t edit it.
title: 'bp guests'
description: 'List the guests of the workspace, and revoke them.'
editUrl: false
sidebar: { order: 30 }
---

List the guests of the workspace, and revoke them.

Guests are people from outside the workspace, invited by email to a page or a call. This is for the admins of the workspace, whoever sent the invitation; `bp d guests` and bp calls guests invite them, and manage those of one page or call.

| Command                                 | Does                                    |
| --------------------------------------- | --------------------------------------- |
| [`bp guests list`](#bp-guests-list)     | List the guests, the last invited first |
| [`bp guests revoke`](#bp-guests-revoke) | Revoke the invitations of guests        |

## bp guests list

List the guests, the last invited first.

Shorter: `bp guests ls`.

```sh
bp guests list [options]
```

One line for each invitation. In the interactive mode, a view: Enter shows an invitation, d revokes it.

| Flag                   | Does                                                                                        |
| ---------------------- | ------------------------------------------------------------------------------------------- |
| `--limit, -L <number>` | shows at most this number of items (default: 30)                                            |
| `--all`                | shows every item, fetching all the pages                                                    |
| `--state <state>`      | only the invitations in this state: pending (not come in yet), accepted, expired or revoked |

## bp guests revoke

Revoke the invitations of guests.

Shorter: `bp guests rm`.

```sh
bp guests revoke [options] <guest>...
```

An email revokes all the invitations of the guest that still work, an id only that one. Their links stop working at once.
