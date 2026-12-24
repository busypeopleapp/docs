---
title: Your day with bp
description: What waits for you, your notifications, your reminders, and how to find anything.
sidebar: { order: 5 }
---

Start with one word:

```sh
bp home
```

![A terminal with the answer of bp home: two late tasks, an invitation to answer, reminders and notifications, then my tasks and my next events.](../../../../assets/screenshots/en/cli/home-light.webp)
![A terminal with the answer of bp home: two late tasks, an invitation to answer, reminders and notifications, then my tasks and my next events.](../../../../assets/screenshots/en/cli/home-dark.webp)

It is the [Home](../../overview/home/) of the web app, in short: what needs you, your first tasks, your events of the next seven days.

| Also                 | Shows                                                         |
| -------------------- | ------------------------------------------------------------- |
| `bp home summary`    | Only how many things wait for you                             |
| `bp home pulse`      | Your week in figures, and your most active projects           |
| `bp home team`       | Your groups, your projects, and the people you work with most |
| `bp home read-first` | The pages chosen for newcomers                                |

## Notifications

A **notification** tells you that something concerns you: a mention, a task given to you, an invitation. Together, they are your [inbox](../../overview/inbox/).

```sh
bp notifications list --unread   # those you haven't read
bp notifications watch           # the new ones, as they come
bp notifications read --all      # mark everything as read
```

`watch` stays open until you press Ctrl+C. It marks nothing as read.

**The email summary** of what you haven't read is yours to set:

```sh
bp notifications email set --digest daily --at 08:30
bp notifications email set --digest off
```

## Reminders

```sh
bp reminders add "tomorrow 9:00" Call the florist
bp reminders add "friday 14:00" Send the program --for karim@example.com
bp reminders list
```

A day without a time reminds at 9:00. In the list, `d` marks a reminder done, so that it isn't sent, and `o` turns it off. `bp reminders others` lists those you set for other people, and `bp reminders cancel` takes one back, with its [ID](../first-steps/#name-things). More on [reminders](../../overview/reminders/).

## Find anything

```sh
bp search poster
```

It looks for the tasks, the pages and the messages at the same time. The start of a word is enough, and accents and capitals don't matter. In a terminal, the results change as you type; Enter opens one.

| You want to                | Type                                                 |
| -------------------------- | ---------------------------------------------------- |
| Search the tasks only      | `bp search poster --in tasks`                        |
| Leave out what is done     | `bp search poster --open`                            |
| Search a person's messages | `bp messages search poster --from karim@example.com` |

Direct messages, groups and private channels are never searched: they are [encrypted](../../chats/encryption/).

## Continue in the web app

```sh
bp open 12               # a task
bp open open-day         # a project
bp open @karim@example.com   # your direct chat with Karim
bp open                  # the workspace
```

With `--no-browser`, `bp` prints the address instead, ready to be pasted in a message.

## Try it yourself

1. Type `bp reminders add "in 2h" Stretch`.
2. Type `bp home summary`, then `bp reminders list`. Your reminder is in the list, as **upcoming**.
3. Select it, and press `o`. It is turned off: it will not be sent. Press `q` to leave.

## Where to go next

- [Tasks and projects](../projects-and-tasks/)
- [Calendar](../calendar/)
- Reference: [`bp home`](../reference/home/), [`bp notifications`](../reference/notifications/), [`bp reminders`](../reference/reminders/), [`bp search`](../reference/search/), [`bp open`](../reference/open/)
