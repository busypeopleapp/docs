---
title: Calendar with bp
description: See your agenda in the terminal, create events, invite people, and find when everyone is free.
sidebar: { order: 10 }
---

## See your agenda

```sh
bp calendar                       # this week
bp calendar --day --date tomorrow
bp calendar --month
```

![The week of January 11 in a terminal: the events of each day with a dot in the color of their calendar, and the keys at the bottom.](../../../../assets/screenshots/en/cli/agenda-light.webp)
![The week of January 11 in a terminal: the events of each day with a dot in the color of their calendar, and the keys at the bottom.](../../../../assets/screenshots/en/cli/agenda-dark.webp)

| Key           | Does                         |
| ------------- | ---------------------------- |
| `d`, `w`, `m` | Shows a day, a week, a month |
| ← and →       | Previous and next one        |
| `t`           | Back to today                |
| Enter         | Opens the event              |
| `o`           | Opens it in the web app      |
| `q`           | Quits                        |

"busy" stands for an event whose details you can't see.

## Create an event

```sh
bp events create "Visit the hall" --start "friday 14:00" --duration 45m \
  --attendee karim@example.com --location "Town hall"
```

The `\` at the end of a line says that the command goes on below. Those you invite get an email. Without `--duration`, the event lasts an hour. A day without a time, such as `--start friday`, makes an event of the whole day.

| Add                         | For                                                                          |
| --------------------------- | ---------------------------------------------------------------------------- |
| `--repeat weekly`           | An event that comes back: `daily`, `weekdays`, `weekly`, `monthly`, `yearly` |
| `--call`                    | A call, which you join in the web app                                        |
| `--calendar "Meeting room"` | Another calendar than your default one                                       |
| `--private`                 | Others only see that you are busy                                            |

## Find a time

```sh
bp calendar free karim@example.com --duration 30m
```

```text
2026-12-24 07:00 – 07:30
```

It is the first moment when you are both free, within the working hours of the workspace and the next 30 days.

## Answer an invitation

```sh
bp -n events invitations
bp events answer 01a2a2de-7db3-70d5-a7cd-c8042339ca03 yes
```

The long number is the ID of the event, which `-n` shows in the first column. Without `-n`, the list is full screen: select the event and press `y`, `m` (maybe) or `n`.

## Change or delete an event

```sh
bp -n events list                       # the next 30 days, with their IDs
bp events update <event> --start 15:00  # same day, another time
bp events delete <event>
```

Replace `<event>` with its ID. Those invited are told by email.

For an event that repeats, say which ones: `--occurrence friday` changes only that day, `--scope following` that day and the next ones, and `--scope all` the whole series.

## Your calendars

```sh
bp calendar list                          # yours, and those you follow
bp calendar list --shared                 # those of the workspace
bp calendar subscribe "School holidays"   # add one to yours
bp calendar hide "School holidays"        # keep it, but don't show it
bp calendar create Personal
```

To see your events in the calendar app of your phone or computer, `bp calendar app-passwords add Phone` gives the server, the user name and a password to type there. The password is shown only once. See [Connect a calendar app](../../calendar/connect-a-calendar-app/).

## Try it yourself

1. Type `bp events create "Lunch break" --start "tomorrow 12:30" --private`. You invited nobody.
2. Type `bp calendar --day --date tomorrow`. It is there.
3. Press `q`, copy the ID from `bp -n events list`, and type `bp events delete` and this ID.

## Go further

- **Precise rules:** `--repeat "FREQ=WEEKLY;BYDAY=MO,WE;COUNT=10"` follows the iCalendar standard: Mondays and Wednesdays, ten times.
- **Your time in figures:** `bp calendar stats --month`.
- **A shared calendar,** for a room for example, is created by a workspace admin: `bp calendar create "Meeting room" --shared --no-overlap`.

## Where to go next

- [Create an event](../../calendar/create-an-event/), in the web app
- Reference: [`bp calendar`](../reference/calendar/), [`bp events`](../reference/events/)
