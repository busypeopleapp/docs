---
# Written by `pnpm commands` from the help of bp: don’t edit it.
title: 'bp chat'
description: 'Chat full screen: my chats, their messages and threads, live.'
editUrl: false
sidebar: { order: 17 }
---

Chat full screen: my chats, their messages and threads, live.

Shorter: `bp c`.

```sh
bp chat [options] [chat]
```

Opens the chat given, or the latest active: general, ch:general, bob@example.com, the number of a topic’s task, or an id. Enter sends, Tab completes a name after @ or goes to the chats, Esc goes to the messages, where Enter opens a thread, r replies, + reacts, e edits, d deletes and p pins. For scripts, see `bp messages`. The messages of private chats (direct chats, groups, private channels) are end-to-end encrypted: this machine reads and sends them once it is one of my devices, see `bp e2ee`.
