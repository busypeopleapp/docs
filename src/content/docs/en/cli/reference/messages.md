---
# Written by `pnpm commands` from the help of bp: don’t edit it.
title: 'bp messages'
description: 'Read, follow, send and search the messages of the chats.'
editUrl: false
sidebar: { order: 19 }
---

Read, follow, send and search the messages of the chats.

Shorter: `bp msg`.

A chat is named as `bp chats` does: general, ch:general, the number of a topic’s task, or its id. A message is named by its number in the chat, as `bp messages ls` shows it, or by its id. The messages of private chats (direct chats, groups, private channels) are end-to-end encrypted: this machine reads them once it is one of my devices, see `bp e2ee`.

| Command                                       | Does                                                                        |
| --------------------------------------------- | --------------------------------------------------------------------------- |
| [`bp messages list`](#bp-messages-list)       | List the latest messages of a chat, oldest first                            |
| [`bp messages send`](#bp-messages-send)       | Send a message to a chat, with files                                        |
| [`bp messages edit`](#bp-messages-edit)       | Change a message of yours                                                   |
| [`bp messages delete`](#bp-messages-delete)   | Delete a message                                                            |
| [`bp messages history`](#bp-messages-history) | Show the previous texts of a message                                        |
| [`bp messages react`](#bp-messages-react)     | React to a message with an emoji: one emoji, or :shortcode: of a custom one |
| [`bp messages unreact`](#bp-messages-unreact) | Take a reaction of yours back from a message                                |
| [`bp messages pin`](#bp-messages-pin)         | Pin a message in its chat, for everyone                                     |
| [`bp messages unpin`](#bp-messages-unpin)     | Unpin a message                                                             |
| [`bp messages pins`](#bp-messages-pins)       | List the pinned messages of a chat, the latest pinned first                 |
| [`bp messages search`](#bp-messages-search)   | Search the messages of the chats, the latest first                          |

## bp messages list

List the latest messages of a chat, oldest first.

Shorter: `bp messages ls`.

```sh
bp messages list [options] <chat>
```

With `--since`, every message since then, unless `--limit` is given. The replies of a thread are listed with `--thread`. `--follow` then shows the new messages as they come, the replies of every thread too, those changed or deleted again, and the reactions when read in a terminal, until Ctrl+C; for scripts, use it with `--jsonl`. Listing marks nothing read: see `bp chats read`.

| Flag                     | Does                                                                                 |
| ------------------------ | ------------------------------------------------------------------------------------ |
| `--since <date>`         | only the messages since this date: 2h, 3d, yesterday, 2026-12-01, "2026-12-01 09:30" |
| `--thread, -t <message>` | the thread of this message instead: its number or id                                 |
| `--follow, -f`           | keeps on showing the messages as they come                                           |
| `--limit, -L <number>`   | shows at most this number of items (default: 30)                                     |
| `--all`                  | shows every item, fetching all the pages                                             |

## bp messages send

Send a message to a chat, with files.

Shorter: `bp messages s`.

```sh
bp messages send [options] <chat> [text...]
```

The text is Markdown: the arguments after the chat, data piped to it (make test \| `bp messages send` general), `--body`, `--body-file` or the editor, which opens without them in interactive mode. @ada@example.com and @"Ada Lovelace" mention a member, @channel everyone in the chat, @here those online. `--thread` replies in the thread of a message, `--reply-to` quotes one.

| Flag                       | Does                                                                          |
| -------------------------- | ----------------------------------------------------------------------------- |
| `--attach, -a <file>`      | attaches this file (repeat it); - is stdin                                    |
| `--thread, -t <message>`   | replies in the thread of this message: its number or id                       |
| `--reply-to, -r <message>` | quotes this message: its number or id                                         |
| `--body, -b <Markdown>`    | the text, in Markdown                                                         |
| `--body-file, -F <file>`   | reads the text, in Markdown, from this file; - reads stdin                    |
| `--editor, -e`             | writes the text in the editor (`$VISUAL`, `$EDITOR` or the editor preference) |

## bp messages edit

Change a message of yours.

Shorter: `bp messages e`.

```sh
bp messages edit [options] <chat> <message> [text...]
```

The new text comes from the arguments, data piped to it, `--body`, `--body-file` or the editor, opened on the message; without them, the editor opens in interactive mode.

| Flag                     | Does                                                                          |
| ------------------------ | ----------------------------------------------------------------------------- |
| `--body, -b <Markdown>`  | the text, in Markdown                                                         |
| `--body-file, -F <file>` | reads the text, in Markdown, from this file; - reads stdin                    |
| `--editor, -e`           | writes the text in the editor (`$VISUAL`, `$EDITOR` or the editor preference) |

## bp messages delete

Delete a message.

Shorter: `bp messages rm`.

```sh
bp messages delete [options] <chat> <message>
```

Yours, or anyone’s for an admin of the channel or of the workspace.

## bp messages history

Show the previous texts of a message.

Shorter: `bp messages h`.

```sh
bp messages history [options] <chat> <message>
```

Of a message of yours, or anyone’s for an admin of the channel or of the workspace.

## bp messages react

React to a message with an emoji: one emoji, or :shortcode: of a custom one.

```sh
bp messages react [options] <chat> <message> <emoji>
```

## bp messages unreact

Take a reaction of yours back from a message.

```sh
bp messages unreact [options] <chat> <message> <emoji>
```

## bp messages pin

Pin a message in its chat, for everyone.

```sh
bp messages pin [options] <chat> <message>
```

## bp messages unpin

Unpin a message.

```sh
bp messages unpin [options] <chat> <message>
```

## bp messages pins

List the pinned messages of a chat, the latest pinned first.

```sh
bp messages pins [options] <chat>
```

## bp messages search

Search the messages of the chats, the latest first.

Shorter: `bp messages find`.

```sh
bp messages search [options] <words...>
```

Finds the messages holding words that start with each word given, case and accents ignored, in the public channels, and the closed channels and topics I am in. Private chats are never searched.

| Flag                   | Does                                                     |
| ---------------------- | -------------------------------------------------------- |
| `--chat, -c <chat>`    | only in this chat                                        |
| `--from <member>`      | only the messages of this member: me, an email or a name |
| `--limit, -L <number>` | shows at most this number of items (default: 30)         |
| `--all`                | shows every item, fetching all the pages                 |
