---
title: Manage a workspace with bp
description: For workspace admins. Members, groups, settings, external people and integrations, from the terminal.
sidebar: { order: 12 }
---

This page is for the **admins of a workspace**: those who invite its members and choose its settings. If you aren't one, `bp` answers that you may not. The rules are explained in [Manage a workspace](../../workspace/look-after-a-workspace/); here are the commands.

## Members

```sh
bp members invite "Hugo Blanc <hugo@example.com>" --group Volunteers --project open-day
bp members list --status invited
bp members resend hugo@example.com
```

Write the name and the email together, between quotes. An email invites the person to choose a password. If the server sends no email, `bp` gives you the link to hand over.

| You want to                     | Type                                                      |
| ------------------------------- | --------------------------------------------------------- |
| Change someone's name, position | `bp members update hugo@example.com --position Volunteer` |
| Make someone an admin           | `bp members admin grant karim@example.com`                |
| Take the role back              | `bp members admin revoke karim@example.com`               |
| Sign someone out everywhere     | `bp members sign-out karim@example.com`                   |
| Remove someone                  | `bp members remove hugo@example.com`                      |

`bp members list` alone opens a full screen list, where the same actions have keys, shown at the bottom.

## Groups

A **group** gathers members, to mention them or to share pages with them in one go.

```sh
bp groups create Volunteers --member zoe@example.com
bp groups members add Volunteers hugo@example.com
bp groups show Volunteers
```

## Settings

```sh
bp workspace settings list               # all of them
bp workspace settings list --changed     # those that differ from the default
bp workspace settings get calendars.free_slot_minutes
bp workspace settings set calendars.free_slot_minutes 45
bp workspace settings set calendars.free_slot_minutes --default
```

`get` explains the setting and what it takes. [Settings of a workspace](../../workspace/settings/) says what they change.

| Also                                                                  | For                            |
| --------------------------------------------------------------------- | ------------------------------ |
| `bp workspace update --name "Acme"`                                   | The name and the description   |
| `bp workspace work-hours set --day mon-fri=09:00-18:00 --day sat=off` | The working hours              |
| `bp workspace encryption get`                                         | What private chats allow       |
| `bp workspace emoji add open_day logo.png`                            | A custom emoji                 |
| `bp workspace read-first pin <page>`                                  | The pages newcomers read first |

## People from outside

```sh
bp guests list --state pending
bp guests revoke lea@example.com
```

A **guest** isn't a member: they open a page or a call by a link received by email. `revoke` stops all their links at once. See [External people](../../workspace/external-people/).

## Company sign-in

```sh
bp workspace domains add example.com
bp workspace domains verify example.com
bp workspace idp add --kind oidc --name "Example"
```

First prove that the email domain is yours: `add` shows a line to put in its DNS, and `verify` looks for it. Then add your **identity provider**, the service that knows the accounts of your organization. `idp add` opens your editor on what to fill in. It stays off until `bp workspace idp update "Example" --enabled on`. See [Single sign-on](../../workspace/single-sign-on/).

## Integrations

An **integration** is a robot that works in the workspace, such as one that announces what another service does.

```sh
bp integrations preview https://bot.example.com/manifest.json   # what it asks for
bp integrations add https://bot.example.com/manifest.json
bp integrations calls "Example bot"        # what it did
bp integrations deliveries "Example bot" --failed
bp integrations remove "Example bot"
```

The address is given by the maker of the integration. Read what it asks for before you accept. See [Integrations](../../workspace/integrations/).

## An example

Ten volunteers join for the open day. Alice has their names in a file, `volunteers.txt`, one on each line, such as `Hugo Blanc <hugo@example.com>`. She types, on macOS or Linux:

```sh
while read -r person; do
  bp members invite "$person" --group Volunteers </dev/null
done < volunteers.txt
```

Each receives an invitation. The next day, `bp members list --status invited` shows who hasn't come yet.

## Try it yourself

This changes nothing:

1. `bp workspace show` gives the size of your workspace, and the limits of its plan if it has one.
2. `bp workspace settings list --changed` shows what was changed since the start.
3. `bp members list --role admin` shows who else is an admin. One admin alone is a risk: see [Look after a workspace](../../workspace/look-after-a-workspace/).

## Where to go next

- Reference: [`bp members`](../reference/members/), [`bp groups`](../reference/groups/), [`bp workspace`](../reference/workspace/), [`bp guests`](../reference/guests/), [`bp integrations`](../reference/integrations/)
