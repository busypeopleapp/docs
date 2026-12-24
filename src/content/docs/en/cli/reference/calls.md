---
# Written by `pnpm commands` from the help of bp: don’t edit it.
title: 'bp calls'
description: 'See the calls of the chats, end them, invite guests.'
editUrl: false
sidebar: { order: 21 }
---

See the calls of the chats, end them, invite guests.

A chat is named as `bp chats` does: general, ch:general, the number of a topic’s task, or its id. Starting and joining a call is done in the apps.

| Command                                                         | Does                                                                      |
| --------------------------------------------------------------- | ------------------------------------------------------------------------- |
| [`bp calls list`](#bp-calls-list)                               | List the calls of a chat, the latest first                                |
| [`bp calls current`](#bp-calls-current)                         | Show the call going on in a chat, and who is in it                        |
| [`bp calls end`](#bp-calls-end)                                 | End the call going on in a chat, for everyone                             |
| [`bp calls guests`](#bp-calls-guests)                           | Manage the guests of a call: people from outside the workspace            |
| [`bp calls guests list`](#bp-calls-guests-list)                 | List the guests of a call, the last invited first                         |
| [`bp calls guests invite`](#bp-calls-guests-invite)             | Invite people to the call going on in a public channel                    |
| [`bp calls guests revoke`](#bp-calls-guests-revoke)             | Take invitations to a call back                                           |
| [`bp calls backgrounds`](#bp-calls-backgrounds)                 | Manage the images shown behind me in video calls                          |
| [`bp calls backgrounds list`](#bp-calls-backgrounds-list)       | List my backgrounds and those shared with the workspace, the latest first |
| [`bp calls backgrounds add`](#bp-calls-backgrounds-add)         | Add images to my backgrounds                                              |
| [`bp calls backgrounds delete`](#bp-calls-backgrounds-delete)   | Delete backgrounds, with their images                                     |
| [`bp calls backgrounds share`](#bp-calls-backgrounds-share)     | Share backgrounds of mine with the workspace                              |
| [`bp calls backgrounds unshare`](#bp-calls-backgrounds-unshare) | Keep shared backgrounds to who added them again                           |

## bp calls list

List the calls of a chat, the latest first.

Shorter: `bp calls ls`.

```sh
bp calls list [options] <chat>
```

| Flag                   | Does                                             |
| ---------------------- | ------------------------------------------------ |
| `--limit, -L <number>` | shows at most this number of items (default: 30) |
| `--all`                | shows every item, fetching all the pages         |

## bp calls current

Show the call going on in a chat, and who is in it.

```sh
bp calls current [options] <chat>
```

Exit code 4 when there is none.

## bp calls end

End the call going on in a chat, for everyone.

```sh
bp calls end [options] <chat>
```

For who started it, and the admins of the chat and of the workspace. Asks first (`--yes` in scripts).

## bp calls guests

Manage the guests of a call: people from outside the workspace.

For who started the call, in a public channel. A guest gets a link by email, which works until the call ends.

## bp calls guests list

List the guests of a call, the last invited first.

Shorter: `bp calls guests ls`.

```sh
bp calls guests list [options] <chat>
```

| Flag            | Does                                                                  |
| --------------- | --------------------------------------------------------------------- |
| `--call <call>` | this call, by the id `bp calls ls` gives, instead of the one going on |

## bp calls guests invite

Invite people to the call going on in a public channel.

```sh
bp calls guests invite [options] <chat> <email>...
```

5 guests at most in a call. Someone invited again gets a new link, and the former one stops working.

## bp calls guests revoke

Take invitations to a call back.

Shorter: `bp calls guests rm`.

```sh
bp calls guests revoke [options] <chat> <email>...
```

Their link stops working, and they leave the call at once.

| Flag            | Does                                                                  |
| --------------- | --------------------------------------------------------------------- |
| `--call <call>` | this call, by the id `bp calls ls` gives, instead of the one going on |

## bp calls backgrounds

Manage the images shown behind me in video calls.

Shorter: `bp calls bg`.

A background is named by its file’s name, or its id.

## bp calls backgrounds list

List my backgrounds and those shared with the workspace, the latest first.

Shorter: `bp calls backgrounds ls`.

```sh
bp calls backgrounds list [options]
```

## bp calls backgrounds add

Add images to my backgrounds.

```sh
bp calls backgrounds add [options] <path>...
```

JPEG, PNG or WebP, up to 10 MB; 5 backgrounds at most, 3 of them shared.

| Flag       | Does                           |
| ---------- | ------------------------------ |
| `--shared` | shares them with the workspace |

## bp calls backgrounds delete

Delete backgrounds, with their images.

Shorter: `bp calls backgrounds rm`.

```sh
bp calls backgrounds delete [options] <background>...
```

Yours, or a shared one for an admin of the workspace. Asks first (`--yes` in scripts).

## bp calls backgrounds share

Share backgrounds of mine with the workspace.

```sh
bp calls backgrounds share [options] <background>...
```

## bp calls backgrounds unshare

Keep shared backgrounds to who added them again.

```sh
bp calls backgrounds unshare [options] <background>...
```
