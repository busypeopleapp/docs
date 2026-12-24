---
title: Chats with bp
description: Chat full screen in the terminal, send a message or a file in one line, and create polls.
sidebar: { order: 8 }
---

## Chat full screen

```sh
bp chat                # your chats
bp chat "Open day"     # one of them
```

![bp chat in a terminal: the chats on the left, the messages of the channel Open day on the right with a poll, and the line to write at the bottom.](../../../../assets/screenshots/en/cli/chat-light.webp)
![bp chat in a terminal: the chats on the left, the messages of the channel Open day on the right with a poll, and the line to write at the bottom.](../../../../assets/screenshots/en/cli/chat-dark.webp)

Your chats are on the left, the messages on the right, and new ones appear by themselves. Write at the bottom, and press Enter to send.

| Where you are | Key            | Does                                  |
| ------------- | -------------- | ------------------------------------- |
| Writing       | Enter          | Sends                                 |
|               | Alt+Enter      | Starts a new line                     |
|               | `@` then Tab   | Completes a name                      |
|               | Tab            | Goes to the chats                     |
|               | Ctrl+F, Ctrl+P | Sends a file, creates a poll          |
|               | Esc            | Goes to the messages                  |
| On a message  | Enter          | Opens its thread                      |
|               | `r`, `+`       | Replies, reacts                       |
|               | `e`, `d`       | Edits or deletes it, when it is yours |
|               | `p`, `v`       | Pins it, votes on a poll              |
|               | `i`            | Goes back to writing                  |
| In the chats  | Enter, `/`     | Opens one, filters them               |
| Everywhere    | Alt+↑, Alt+↓   | Previous and next chat                |
|               | Ctrl+C         | Quits                                 |

## Send a message

One line is enough, without opening anything:

```sh
bp messages send "Open day" "The posters are ready @karim@example.com"
bp messages send "Open day" "The plan of the hall" --attach plan.pdf
bp messages send "Open day" "Yes, Tuesday" --thread 74
```

- **Mention someone:** `@` and their email, or `@"Karim Benali"`. `@channel` tells everyone in the chat, and `@here` those who are online.
- **Reply in a thread:** `--thread` and the number of the message, which `bp messages list` shows.

## Read

```sh
bp messages list "Open day"                    # the latest
bp messages list "Open day" --since yesterday
bp messages list "Open day" --follow           # and the new ones, until Ctrl+C
bp messages search poster
bp chats read "Open day"                       # mark as read
```

`bp messages list` marks nothing as read. `bp chat` does, as you see the messages.

## Channels and groups

| You want to                   | Type                                               |
| ----------------------------- | -------------------------------------------------- |
| See your chats                | `bp chats list`, or `--unread` for those with news |
| Find a channel to join        | `bp chats directory`, then `bp chats join Ideas`   |
| Leave one                     | `bp chats leave Ideas`                             |
| Create one (workspace admins) | `bp chats create Volunteers --visibility closed`   |
| Add someone                   | `bp chats members add Volunteers zoe@example.com`  |
| Silence one                   | `bp chats prefs "Open day" --mute "tomorrow 9:00"` |
| Be told only of mentions      | `bp chats prefs "Open day" --notify mentions`      |

Direct chats, groups and private channels need one more step, once: see [Private chats](../private-chats/).

## Polls

```sh
bp poll create "Open day" "Which day for the briefing?" --option Monday --option Tuesday --closes friday
bp poll vote "Open day" 76 Tuesday
bp poll show "Open day" 76
```

`76` is the number of the message. A poll has 2 to 20 options. Private chats have no polls.

## Calls and presence

You join a call in the web app. `bp` shows them:

```sh
bp calls current "Open day"     # who is in the call now
bp calls list "Open day"        # the former ones
bp presence get                 # who is online
bp presence set dnd             # do not disturb; online to come back
```

## Try it yourself

1. Type `bp messages list general`. Those are the latest messages of the channel everyone is in.
2. Type `bp chat`, choose a chat with the arrows, and press Enter.
3. Press Esc, choose a message, and press Enter: its thread opens. Esc takes you back, and `q` quits.

You wrote nothing: nobody was disturbed.

## Go further

- **Send what another command says:** `make test | bp messages send general`.
- **Emoji:** `bp messages react general 11 👍`, or `:shortcode:` for one of the workspace.
- **A long message:** `--editor` opens your text editor, and `--body-file note.md` takes a file.
- **A narrow terminal** (under 76 characters) shows the chats or the messages, not both.

## Where to go next

- [Private chats](../private-chats/)
- Reference: [`bp chat`](../reference/chat/), [`bp chats`](../reference/chats/), [`bp messages`](../reference/messages/), [`bp poll`](../reference/poll/), [`bp calls`](../reference/calls/), [`bp presence`](../reference/presence/)
