---
# Written by `pnpm commands` from the help of bp: don’t edit it.
title: 'bp admin'
description: 'Administer an instance: its workspaces, its users, its plans, its storages, its settings and the servers of its calls.'
editUrl: false
sidebar: { order: 32 }
---

Administer an instance: its workspaces, its users, its plans, its storages, its settings and the servers of its calls.

Shorter: `bp adm`.

For the administrators of the instance, signed in with `bp auth instance`. It acts on the instance of the current workspace, or on the one of `--workspace`, given as its admin host: bp `-w` admin.example.com admin. The admins of a workspace manage it with `bp workspace` and bp members.

| Command                                                                     | Does                                                                                         |
| --------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- |
| [`bp admin workspaces`](#bp-admin-workspaces)                               | The workspaces of the instance: create, change and delete them, and manage who is in them    |
| [`bp admin workspaces list`](#bp-admin-workspaces-list)                     | List the workspaces in use, by slug                                                          |
| [`bp admin workspaces show`](#bp-admin-workspaces-show)                     | Show a workspace, in use or deleted                                                          |
| [`bp admin workspaces create`](#bp-admin-workspaces-create)                 | Create a workspace                                                                           |
| [`bp admin workspaces update`](#bp-admin-workspaces-update)                 | Change a workspace: its name, its address, its language, its plan, what its members may do   |
| [`bp admin workspaces delete`](#bp-admin-workspaces-delete)                 | Delete workspaces, which can be restored for a while                                         |
| [`bp admin workspaces restore`](#bp-admin-workspaces-restore)               | Bring back deleted workspaces                                                                |
| [`bp admin workspaces members`](#bp-admin-workspaces-members)               | List who is in a workspace, add, invite again and remove them                                |
| [`bp admin workspaces members list`](#bp-admin-workspaces-members-list)     | List the members of a workspace, by email                                                    |
| [`bp admin workspaces members add`](#bp-admin-workspaces-members-add)       | Add a user of the instance to a workspace                                                    |
| [`bp admin workspaces members resend`](#bp-admin-workspaces-members-resend) | Send again the invitation of members who never chose a password                              |
| [`bp admin workspaces members remove`](#bp-admin-workspaces-members-remove) | Remove members from a workspace                                                              |
| [`bp admin workspaces admins`](#bp-admin-workspaces-admins)                 | Make members admins of a workspace, or take it back                                          |
| [`bp admin workspaces admins grant`](#bp-admin-workspaces-admins-grant)     | Make members admins of a workspace                                                           |
| [`bp admin workspaces admins revoke`](#bp-admin-workspaces-admins-revoke)   | Take back the admin role of members                                                          |
| [`bp admin workspaces erase-member`](#bp-admin-workspaces-erase-member)     | Remove a member from a workspace for good, and erase their data from it                      |
| [`bp admin workspaces export-member`](#bp-admin-workspaces-export-member)   | Export the data of a member from a workspace                                                 |
| [`bp admin users`](#bp-admin-users)                                         | The users of the instance: their accounts, names, sessions and workspaces                    |
| [`bp admin users list`](#bp-admin-users-list)                               | List the users of the instance, by email                                                     |
| [`bp admin users show`](#bp-admin-users-show)                               | Show a user: their account, and their name in each workspace                                 |
| [`bp admin users create`](#bp-admin-users-create)                           | Create a user, in one or more workspaces, and invite them                                    |
| [`bp admin users update`](#bp-admin-users-update)                           | Change the account of a user: disabled or not, instance admin or not, language, time zone    |
| [`bp admin users names`](#bp-admin-users-names)                             | Change the name of a user in a workspace, or in the instance                                 |
| [`bp admin users sign-out`](#bp-admin-users-sign-out)                       | End the sessions of users, in every workspace                                                |
| [`bp admin users reset-mfa`](#bp-admin-users-reset-mfa)                     | Remove the second factors of users who lost them                                             |
| [`bp admin users workspaces`](#bp-admin-users-workspaces)                   | List the workspaces a user is in                                                             |
| [`bp admin plans`](#bp-admin-plans)                                         | The plans of the instance: what the workspaces that have one may use                         |
| [`bp admin plans list`](#bp-admin-plans-list)                               | List the plans, by name                                                                      |
| [`bp admin plans show`](#bp-admin-plans-show)                               | Show a plan: its limits and its features                                                     |
| [`bp admin plans create`](#bp-admin-plans-create)                           | Create a plan                                                                                |
| [`bp admin plans update`](#bp-admin-plans-update)                           | Change a plan, for the workspaces that have it too                                           |
| [`bp admin plans delete`](#bp-admin-plans-delete)                           | Delete plans                                                                                 |
| [`bp admin plans features`](#bp-admin-plans-features)                       | List the features a plan can include                                                         |
| [`bp admin plans limits`](#bp-admin-plans-limits)                           | List the settings of the workspaces a plan can limit                                         |
| [`bp admin settings`](#bp-admin-settings)                                   | The settings of the instance: read and change them                                           |
| [`bp admin settings list`](#bp-admin-settings-list)                         | List the settings by key, with their values                                                  |
| [`bp admin settings get`](#bp-admin-settings-get)                           | Show a setting: its value, what it does and what it takes                                    |
| [`bp admin settings set`](#bp-admin-settings-set)                           | Change a setting, or give it back its default                                                |
| [`bp admin storages`](#bp-admin-storages)                                   | The storages of the instance: where the files of the workspaces are kept                     |
| [`bp admin storages list`](#bp-admin-storages-list)                         | List the storages, by name                                                                   |
| [`bp admin storages show`](#bp-admin-storages-show)                         | Show a storage and its settings                                                              |
| [`bp admin storages create`](#bp-admin-storages-create)                     | Create a storage                                                                             |
| [`bp admin storages validate`](#bp-admin-storages-validate)                 | Check that the server can write in a storage, or in one to create                            |
| [`bp admin storages update`](#bp-admin-storages-update)                     | Rename a storage, or change its settings                                                     |
| [`bp admin storages default`](#bp-admin-storages-default)                   | Make a storage the default one, for the new workspaces                                       |
| [`bp admin storages delete`](#bp-admin-storages-delete)                     | Delete storages no workspace uses                                                            |
| [`bp admin providers`](#bp-admin-providers)                                 | The social sign-in of the instance: Google, Apple, Microsoft, LinkedIn, GitHub               |
| [`bp admin providers list`](#bp-admin-providers-list)                       | List the providers: whether they are on, their credentials, the redirect URL to register     |
| [`bp admin providers set`](#bp-admin-providers-set)                         | Give the credentials of a provider                                                           |
| [`bp admin providers on`](#bp-admin-providers-on)                           | Offer a provider, once it has its credentials                                                |
| [`bp admin providers off`](#bp-admin-providers-off)                         | Stop offering a provider                                                                     |
| [`bp admin nodes`](#bp-admin-nodes)                                         | The servers of the calls: the SFUs, which carry them, and the TURN servers, which relay them |
| [`bp admin nodes list`](#bp-admin-nodes-list)                               | List the nodes, by name, with their load                                                     |
| [`bp admin nodes show`](#bp-admin-nodes-show)                               | Show a node and its load                                                                     |
| [`bp admin nodes create`](#bp-admin-nodes-create)                           | Register an SFU or a TURN server, and get its key                                            |
| [`bp admin nodes update`](#bp-admin-nodes-update)                           | Change the name, addresses, capacity or region of a node                                     |
| [`bp admin nodes drain`](#bp-admin-nodes-drain)                             | Stop giving a node new calls, or new relays; those it has go on                              |
| [`bp admin nodes activate`](#bp-admin-nodes-activate)                       | Put a node that was drained back in service                                                  |
| [`bp admin nodes replace-key`](#bp-admin-nodes-replace-key)                 | Give a node a new key                                                                        |
| [`bp admin nodes delete`](#bp-admin-nodes-delete)                           | Delete a node nothing uses                                                                   |
| [`bp admin nodes keys`](#bp-admin-nodes-keys)                               | Show the state of the keys of the calls, never the keys                                      |
| [`bp admin nodes rotate-key`](#bp-admin-nodes-rotate-key)                   | Replace a key of the calls                                                                   |

## bp admin workspaces

The workspaces of the instance: create, change and delete them, and manage who is in them.

Shorter: `bp admin ws`.

A workspace is named by its slug, its name when no other has it, or its id; a user by their email, their id, or me.

## bp admin workspaces list

List the workspaces in use, by slug.

Shorter: `bp admin workspaces ls`.

```sh
bp admin workspaces list [options] [search]
```

The search is looked for in the names. In the interactive mode, a view: Enter shows a workspace, m opens its members, n makes one, e changes one, d deletes one, r brings back a deleted one.

| Flag                   | Does                                                   |
| ---------------------- | ------------------------------------------------------ |
| `--limit, -L <number>` | shows at most this number of items (default: 30)       |
| `--all`                | shows every item, fetching all the pages               |
| `--deleted`            | the deleted ones instead, until they are gone for good |

## bp admin workspaces show

Show a workspace, in use or deleted.

```sh
bp admin workspaces show [options] <workspace>
```

Who is in it: `bp adm ws members ls`.

## bp admin workspaces create

Create a workspace.

Shorter: `bp admin workspaces add`.

```sh
bp admin workspaces create [options] <name>
```

Nobody is in it at first, not even who creates it: `--owner` adds a user of the instance as its admin. Without `--storage`, it gets the default storage of the instance, or the first one made later; a storage can’t be changed afterwards. With `--no-storage`, it has none: it takes no file, emoji nor profile picture until `bp adm ws update` `--storage` gives it one, once.

| Flag                          | Does                                                                                                |
| ----------------------------- | --------------------------------------------------------------------------------------------------- |
| `--slug <slug>`               | its slug, in its address; made from the name by default                                             |
| `--description <description>` | its description                                                                                     |
| `--plan <plan>`               | its plan; none by default, so no limit                                                              |
| `--storage <storage>`         | the storage of its files                                                                            |
| `--no-storage`                | no storage, even when the instance has a default one                                                |
| `--locale <language>`         | its language, such as fr_FR: that of the accounts made when inviting people to it; en_US by default |
| `--owner <user>`              | the user who becomes its admin                                                                      |
| `--first-name <name>`         | the first name of `--owner` there                                                                   |
| `--last-name <name>`          | the last name of `--owner` there                                                                    |

## bp admin workspaces update

Change a workspace: its name, its address, its language, its plan, what its members may do.

Shorter: `bp admin workspaces edit`.

```sh
bp admin workspaces update [options] <workspace>
```

Only what is given changes; an empty description clears it. A new slug changes the address: the links to the old one break. A storage is only given to a workspace that has none, for good. Read-only, the members read and export but change nothing; locked, they can only leave with their data; both ask first (`--yes` in scripts). Without a flag in the interactive mode, a form has them all.

| Flag                          | Does                                                                              |
| ----------------------------- | --------------------------------------------------------------------------------- |
| `--name <name>`               | its new name                                                                      |
| `--slug <slug>`               | its new slug, in its address                                                      |
| `--description <description>` | its description                                                                   |
| `--plan <plan>`               | its plan, or none                                                                 |
| `--storage <storage>`         | the storage of its files, when it has none                                        |
| `--locale <language>`         | its language, such as fr_FR: that of the accounts made when inviting people to it |
| `--state <state>`             | what its members may do: a state, active, read-only or locked                     |

## bp admin workspaces delete

Delete workspaces, which can be restored for a while.

Shorter: `bp admin workspaces rm`.

```sh
bp admin workspaces delete [options] <workspace>...
```

Their members lose them at once. The instance keeps them for the days of its setting workspaces.workspaces.purge_days, 30 by default; then everything in them is deleted for good.

## bp admin workspaces restore

Bring back deleted workspaces.

```sh
bp admin workspaces restore [options] <workspace>...
```

As they were, with their members, data and files. `bp adm ws ls` `--deleted` lists them.

## bp admin workspaces members

List who is in a workspace, add, invite again and remove them.

Shorter: `bp admin workspaces mb`.

## bp admin workspaces members list

List the members of a workspace, by email.

Shorter: `bp admin workspaces members ls`.

```sh
bp admin workspaces members list [options] <workspace>
```

In the interactive mode, a view: n adds a member, a makes one an admin or takes it back, i sends their invitation again, x exports their data, d removes them.

| Flag                   | Does                                             |
| ---------------------- | ------------------------------------------------ |
| `--limit, -L <number>` | shows at most this number of items (default: 30) |
| `--all`                | shows every item, fetching all the pages         |

## bp admin workspaces members add

Add a user of the instance to a workspace.

```sh
bp admin workspaces members add [options] <workspace> <user>
```

Without `--first-name` and `--last-name`, they get the name they already have in the instance; without one, the interactive mode asks for it. Someone already in the workspace is renamed there. People without an account are created with `bp adm u create`, or invited by the admins of the workspace: `bp mb invite`.

| Flag                  | Does                               |
| --------------------- | ---------------------------------- |
| `--first-name <name>` | their first name in this workspace |
| `--last-name <name>`  | their last name in this workspace  |

## bp admin workspaces members resend

Send again the invitation of members who never chose a password.

```sh
bp admin workspaces members resend [options] <workspace> <user>...
```

At most once an hour; the links sent before still work. When the instance sends no mail, bp shows the link to give them.

## bp admin workspaces members remove

Remove members from a workspace.

Shorter: `bp admin workspaces members rm`.

```sh
bp admin workspaces members remove [options] <workspace> <user>...
```

They lose access; their account, their other workspaces and what they wrote stay.

## bp admin workspaces admins

Make members admins of a workspace, or take it back.

`bp adm ws members ls` shows who they are.

## bp admin workspaces admins grant

Make members admins of a workspace.

```sh
bp admin workspaces admins grant [options] <workspace> <user>...
```

## bp admin workspaces admins revoke

Take back the admin role of members.

```sh
bp admin workspaces admins revoke [options] <workspace> <user>...
```

## bp admin workspaces erase-member

Remove a member from a workspace for good, and erase their data from it.

```sh
bp admin workspaces erase-member [options] <workspace> <user>
```

Only on their written request: it can’t be undone, and it is written to the admin log. Their messages and comments are erased, what only they could see is deleted, and what they shared (pages, tasks, events) stays without their name. Their account and their other workspaces stay. It asks twice: a question, then their email to type; a script gives `--yes` and `--confirm`.

| Flag                | Does                                                    |
| ------------------- | ------------------------------------------------------- |
| `--confirm <email>` | the email of the member, to confirm without being asked |

## bp admin workspaces export-member

Export the data of a member from a workspace.

```sh
bp admin workspaces export-member [options] <workspace> <user>
```

Only on their written request: it is written to the admin log. The archive is mine to download, among my own exports, and to hand to them. One an hour for a member.

## bp admin users

The users of the instance: their accounts, names, sessions and workspaces.

Shorter: `bp admin u`.

A user is named by their email, their id, or me. Who is in a workspace is managed with `bp adm ws members`.

## bp admin users list

List the users of the instance, by email.

Shorter: `bp admin users ls`.

```sh
bp admin users list [options] [search]
```

The search is looked for in the emails. In the interactive mode, a view: Enter shows a user, n creates one, w opens their workspaces, e changes their account, r their names, x signs them out, m resets their second factors.

| Flag                   | Does                                                                                                         |
| ---------------------- | ------------------------------------------------------------------------------------------------------------ |
| `--limit, -L <number>` | shows at most this number of items (default: 30)                                                             |
| `--all`                | shows every item, fetching all the pages                                                                     |
| `--sort <email>`       | sorts by email, created (the latest first), role (the instance admins first) or account (the disabled first) |
| `--bots`               | the bots of the integrations, instead of people                                                              |

## bp admin users show

Show a user: their account, and their name in each workspace.

```sh
bp admin users show [options] <user>
```

## bp admin users create

Create a user, in one or more workspaces, and invite them.

Shorter: `bp admin users add`.

```sh
bp admin users create [options] <email>
```

With their name, as in a mail: "Ada Lovelace \<ada@example.com>", or with `--first-name` and `--last-name`: it is theirs in the instance and in each workspace given. A mail invites them to the first one, to choose a password; when the instance sends no mail, bp shows the link to give them. It is all done, or nothing is. `--instance-admin` asks first (`--yes` in scripts). Someone who has an account is added to a workspace with `bp adm ws members add`. Here `--workspace` is where they go: another instance is chosen with bp `-w` before the command.

| Flag                      | Does                                                                               |
| ------------------------- | ---------------------------------------------------------------------------------- |
| `--workspace <workspace>` | a workspace they join, needed; repeatable                                          |
| `--first-name <name>`     | their first name                                                                   |
| `--last-name <name>`      | their last name                                                                    |
| `--middle-name <name>`    | their middle name                                                                  |
| `--nickname <nickname>`   | their nickname                                                                     |
| `--title <title>`         | their title, such as Dr                                                            |
| `--locale <language>`     | the language of the account, such as fr_FR; that of the first workspace by default |
| `--instance-admin`        | an administrator of the instance                                                   |

## bp admin users update

Change the account of a user: disabled or not, instance admin or not, language, time zone.

Shorter: `bp admin users edit`.

```sh
bp admin users update [options] <user>
```

Only what is given changes. Disabled, they can’t sign in, and their sessions end; `--disabled=false` lets them in again. An instance admin manages all its workspaces, users and settings; `--instance-admin=false` takes it back. Both ask first (`--yes` in scripts), and neither can be done to my own account. An empty time zone takes the one of the device: `--timezone` "". Their email can’t be changed; their names are: `bp adm u names`. Without a flag in the interactive mode, a form has them all.

| Flag                  | Does                                                     |
| --------------------- | -------------------------------------------------------- |
| `--instance-admin`    | an administrator of the instance (=false: no longer)     |
| `--disabled`          | can’t sign in (=false: can again)                        |
| `--locale <language>` | the language BusyPeople writes to them in, such as fr_FR |
| `--timezone <zone>`   | their time zone, such as Europe/Paris                    |

## bp admin users names

Change the name of a user in a workspace, or in the instance.

```sh
bp admin users names [options] <user> [workspace]
```

Without a workspace, the name they have in the instance: bp gives it to them in the workspaces they are added to. Only what is given changes; an empty value clears it, but for the first and last names in a workspace: `--nickname` "". Each workspace says whether it uses titles and nicknames. Without a flag in the interactive mode, a form has them all.

| Flag                    | Does                    |
| ----------------------- | ----------------------- |
| `--first-name <name>`   | their first name        |
| `--last-name <name>`    | their last name         |
| `--middle-name <name>`  | their middle name       |
| `--nickname <nickname>` | their nickname          |
| `--title <title>`       | their title, such as Dr |

## bp admin users sign-out

End the sessions of users, in every workspace.

```sh
bp admin users sign-out [options] <user>...
```

On all their devices, which are told why; a mail tells them too. They can sign in again: `--disabled` of `bp adm u update` prevents it. My own current session stays.

## bp admin users reset-mfa

Remove the second factors of users who lost them.

```sh
bp admin users reset-mfa [options] <user>...
```

With their recovery codes and their trusted browsers: they sign in with their password alone, then add a second factor again. Be sure it is them who ask. It is written to the admin log.

## bp admin users workspaces

List the workspaces a user is in.

Shorter: `bp admin users ws`.

```sh
bp admin users workspaces [options] <user>
```

Add them to one, or remove them, with `bp adm ws members`. In the interactive mode, a view: r changes their name in a workspace.

## bp admin plans

The plans of the instance: what the workspaces that have one may use.

A plan is named by its name or its id. Give one to a workspace with `bp adm ws update` `--plan`; a workspace without a plan has every feature and no limit.

## bp admin plans list

List the plans, by name.

Shorter: `bp admin plans ls`.

```sh
bp admin plans list [options] [search]
```

The search is looked for in the names. In the interactive mode, a view: Enter shows a plan, n makes one, e changes one, d deletes one.

| Flag                   | Does                                             |
| ---------------------- | ------------------------------------------------ |
| `--limit, -L <number>` | shows at most this number of items (default: 30) |
| `--all`                | shows every item, fetching all the pages         |

## bp admin plans show

Show a plan: its limits and its features.

```sh
bp admin plans show [options] <plan>
```

With `--json`, what `--file` of create and update takes.

## bp admin plans create

Create a plan.

Shorter: `bp admin plans add`.

```sh
bp admin plans create [options] <name>
```

What isn’t given is unlimited, but a feature that isn’t given is turned off in the workspaces that have the plan. The flags go over what `--file` says. Without an argument in the interactive mode, a form.

| Flag                           | Does                                                                                                    |
| ------------------------------ | ------------------------------------------------------------------------------------------------------- |
| `--description <description>`  | its description, for the administrators                                                                 |
| `--users <number>`             | the most users a workspace has: a number, or unlimited                                                  |
| `--storage <size>`             | the most its files take: a size such as 10GB, or unlimited                                              |
| `--messages <number>`          | the most messages it has: a number, or unlimited                                                        |
| `--projects <number>`          | the most projects it has: a number, or unlimited                                                        |
| `--documents <number>`         | the most pages it has: a number, or unlimited                                                           |
| `--call-participants <number>` | the most people in one call: a number from 2, or unlimited                                              |
| `--call-hours <number>`        | the most hours of calls in a calendar month (UTC): a number, or unlimited                               |
| `--limit <key=number>`         | limits a setting of the workspaces: key=number, or key=unlimited (repeat it); see `bp adm plans limits` |
| `--file, -F <path>`            | reads the plan from this path, JSON with comments, as show `--json` writes it; - for stdin              |
| `--feature <feature>`          | includes this feature, or all (repeat it); see `bp adm plans features`                                  |

## bp admin plans update

Change a plan, for the workspaces that have it too.

Shorter: `bp admin plans edit`.

```sh
bp admin plans update [options] <plan>
```

Only what is given changes; an empty description clears it. In `--file`, null takes a limit away, and the features given replace those of the plan; the flags go over it. Without a flag in the interactive mode, a form.

| Flag                           | Does                                                                                                    |
| ------------------------------ | ------------------------------------------------------------------------------------------------------- |
| `--name <name>`                | its new name                                                                                            |
| `--description <description>`  | its description, for the administrators                                                                 |
| `--users <number>`             | the most users a workspace has: a number, or unlimited                                                  |
| `--storage <size>`             | the most its files take: a size such as 10GB, or unlimited                                              |
| `--messages <number>`          | the most messages it has: a number, or unlimited                                                        |
| `--projects <number>`          | the most projects it has: a number, or unlimited                                                        |
| `--documents <number>`         | the most pages it has: a number, or unlimited                                                           |
| `--call-participants <number>` | the most people in one call: a number from 2, or unlimited                                              |
| `--call-hours <number>`        | the most hours of calls in a calendar month (UTC): a number, or unlimited                               |
| `--limit <key=number>`         | limits a setting of the workspaces: key=number, or key=unlimited (repeat it); see `bp adm plans limits` |
| `--file, -F <path>`            | reads the plan from this path, JSON with comments, as show `--json` writes it; - for stdin              |
| `--add-feature <feature>`      | includes this feature too, or all (repeat it)                                                           |
| `--remove-feature <feature>`   | no longer includes this feature, or all (repeat it)                                                     |

## bp admin plans delete

Delete plans.

Shorter: `bp admin plans rm`.

```sh
bp admin plans delete [options] <plan>...
```

The workspaces that have one are left without a plan: with every feature, and no limit.

## bp admin plans features

List the features a plan can include.

```sh
bp admin plans features [options]
```

## bp admin plans limits

List the settings of the workspaces a plan can limit.

```sh
bp admin plans limits [options]
```

## bp admin settings

The settings of the instance: read and change them.

They are those of the whole instance: the admins of a workspace change its own with `bp workspace settings`.

## bp admin settings list

List the settings by key, with their values.

Shorter: `bp admin settings ls`.

```sh
bp admin settings list [options] [search]
```

The search is looked for in the keys, the titles and the descriptions. The secret values are hidden. In the interactive mode, Enter changes the setting selected, and d gives it back its default.

| Flag                    | Does                                                 |
| ----------------------- | ---------------------------------------------------- |
| `--category <category>` | only those of this category, the start of their keys |
| `--changed`             | only those that don’t have their default value       |

## bp admin settings get

Show a setting: its value, what it does and what it takes.

```sh
bp admin settings get [options] <setting>
```

In a script, prints the value alone. A secret one is hidden: `--reveal` shows it.

| Flag       | Does                 |
| ---------- | -------------------- |
| `--reveal` | shows a secret value |

## bp admin settings set

Change a setting, or give it back its default.

```sh
bp admin settings set [options] <setting> [value]
```

on and off are the values of a switch, and a time is written 45s, 1h30m or 7d; `bp adm settings get` shows what a setting takes. A secret value is asked for, or read with `--stdin`, never given as an argument. A setting with a warning asks first (`--yes` in scripts).

| Flag        | Does                                    |
| ----------- | --------------------------------------- |
| `--default` | gives it back its default value         |
| `--stdin`   | reads the value from the standard input |

## bp admin storages

The storages of the instance: where the files of the workspaces are kept.

A storage is named by its name or its id. It is a folder of the server (local), a bucket of S3 or of a compatible service (s3), or a container of Azure Blob Storage (azblob). A new workspace gets the default one.

## bp admin storages list

List the storages, by name.

Shorter: `bp admin storages ls`.

```sh
bp admin storages list [options] [search]
```

The search is looked for in the names. In the interactive mode, a view: Enter shows a storage, n makes one, e changes one, v checks one, t makes one the default, d deletes one.

| Flag                   | Does                                             |
| ---------------------- | ------------------------------------------------ |
| `--limit, -L <number>` | shows at most this number of items (default: 30) |
| `--all`                | shows every item, fetching all the pages         |
| `--type <type>`        | only those of this type: local, s3 or azblob     |

## bp admin storages show

Show a storage and its settings.

```sh
bp admin storages show [options] <storage>
```

Its secret key is left out: `--reveal` shows it.

| Flag       | Does                 |
| ---------- | -------------------- |
| `--reveal` | shows its secret key |

## bp admin storages create

Create a storage.

Shorter: `bp admin storages add`.

```sh
bp admin storages create [options] <local|s3|azblob> <name>
```

The server checks it first, by writing and deleting a file there. The first storage of an instance is the default one. A secret key is asked for, or read with `--stdin` or in `--file`, never given as an argument. Without an argument in the interactive mode, a form.

| Flag                      | Does                                                                                         |
| ------------------------- | -------------------------------------------------------------------------------------------- |
| `--root-path <folder>`    | local: the folder of the server, from its root                                               |
| `--file-mode <mode>`      | local: the mode of the files, in octal; 600 by default                                       |
| `--bucket <bucket>`       | s3: the bucket                                                                               |
| `--endpoint <address>`    | s3: the address of the service, such as https://s3.amazonaws.com                             |
| `--region <region>`       | s3: the region; us-east-1 by default                                                         |
| `--access-key <id>`       | s3: the id of the access key                                                                 |
| `--path-style`            | s3: names the bucket in the path, not in the host, as MinIO needs                            |
| `--account-url <address>` | azblob: the address of the account, such as https://account.blob.core.windows.net/           |
| `--container <container>` | azblob: the container, which exists already                                                  |
| `--stdin`                 | reads the secret key (s3), or the account key (azblob, for Azurite), from the standard input |
| `--file, -F <path>`       | reads the settings from this path, JSON with comments; - for stdin                           |
| `--default`               | makes it the default one, for the new workspaces                                             |

## bp admin storages validate

Check that the server can write in a storage, or in one to create.

```sh
bp admin storages validate [options] <storage|local|s3|azblob>
```

The server writes and deletes a file there, and changes nothing else. With a type and settings, as create takes them, it checks a storage before it is created; with the flags of update, a change before it is made.

| Flag                      | Does                                                                                         |
| ------------------------- | -------------------------------------------------------------------------------------------- |
| `--root-path <folder>`    | local: the folder of the server, from its root                                               |
| `--file-mode <mode>`      | local: the mode of the files, in octal; 600 by default                                       |
| `--bucket <bucket>`       | s3: the bucket                                                                               |
| `--endpoint <address>`    | s3: the address of the service, such as https://s3.amazonaws.com                             |
| `--region <region>`       | s3: the region; us-east-1 by default                                                         |
| `--access-key <id>`       | s3: the id of the access key                                                                 |
| `--path-style`            | s3: names the bucket in the path, not in the host, as MinIO needs                            |
| `--account-url <address>` | azblob: the address of the account, such as https://account.blob.core.windows.net/           |
| `--container <container>` | azblob: the container, which exists already                                                  |
| `--stdin`                 | reads the secret key (s3), or the account key (azblob, for Azurite), from the standard input |
| `--file, -F <path>`       | reads the settings from this path, JSON with comments; - for stdin                           |

## bp admin storages update

Rename a storage, or change its settings.

Shorter: `bp admin storages edit`.

```sh
bp admin storages update [options] <storage>
```

Only what is given changes, its secret key included; an empty value clears an optional setting. Its type can’t change. The server checks the new settings before it uses them. Its files aren’t moved: they have to be where the new settings say, so bp asks first when it has some. Without a flag in the interactive mode, a form.

| Flag                      | Does                                                                                         |
| ------------------------- | -------------------------------------------------------------------------------------------- |
| `--name <name>`           | its new name                                                                                 |
| `--root-path <folder>`    | local: the folder of the server, from its root                                               |
| `--file-mode <mode>`      | local: the mode of the files, in octal; 600 by default                                       |
| `--bucket <bucket>`       | s3: the bucket                                                                               |
| `--endpoint <address>`    | s3: the address of the service, such as https://s3.amazonaws.com                             |
| `--region <region>`       | s3: the region; us-east-1 by default                                                         |
| `--access-key <id>`       | s3: the id of the access key                                                                 |
| `--path-style`            | s3: names the bucket in the path, not in the host, as MinIO needs                            |
| `--account-url <address>` | azblob: the address of the account, such as https://account.blob.core.windows.net/           |
| `--container <container>` | azblob: the container, which exists already                                                  |
| `--stdin`                 | reads the secret key (s3), or the account key (azblob, for Azurite), from the standard input |
| `--file, -F <path>`       | reads the settings from this path, JSON with comments; - for stdin                           |

## bp admin storages default

Make a storage the default one, for the new workspaces.

```sh
bp admin storages default [options] <storage>
```

The workspaces that have a storage keep it.

## bp admin storages delete

Delete storages no workspace uses.

Shorter: `bp admin storages rm`.

```sh
bp admin storages delete [options] <storage>...
```

The instance forgets them; nothing is deleted where they keep files.

## bp admin providers

The social sign-in of the instance: Google, Apple, Microsoft, LinkedIn, GitHub.

The members sign in with the providers that are on, in the workspaces that allow them. Each needs credentials, from its developer console, where its redirect URL has to be registered. The identity providers of a workspace are in `bp workspace idp`.

## bp admin providers list

List the providers: whether they are on, their credentials, the redirect URL to register.

Shorter: `bp admin providers ls`.

```sh
bp admin providers list [options]
```

In the interactive mode, a view: Enter shows a provider, c gives its credentials, o turns it on or off.

## bp admin providers set

Give the credentials of a provider.

```sh
bp admin providers set [options] <provider>
```

Only what is given changes. The secret is asked for, or read with `--stdin`, never given as an argument: the client secret, or the .p8 file for Apple (`--stdin` \< key.p8). Without a flag in the interactive mode, a form.

| Flag               | Does                                                                     |
| ------------------ | ------------------------------------------------------------------------ |
| `--client-id <id>` | the client id (for Apple, the Services ID)                               |
| `--team-id <id>`   | apple: the id of the team                                                |
| `--key-id <id>`    | apple: the id of the key                                                 |
| `--stdin`          | reads the client secret, or Apple’s private key, from the standard input |

## bp admin providers on

Offer a provider, once it has its credentials.

```sh
bp admin providers on [options] <provider>
```

## bp admin providers off

Stop offering a provider.

```sh
bp admin providers off [options] <provider>
```

Its credentials are kept.

## bp admin nodes

The servers of the calls: the SFUs, which carry them, and the TURN servers, which relay them.

A node is named by its name or its id. Registering one gives its key and starts no server; deleting one stops none. To remove a node without cutting calls: `bp adm nodes drain` \<node> `--wait`, stop its server, then `bp adm nodes delete` \<node>.

## bp admin nodes list

List the nodes, by name, with their load.

Shorter: `bp admin nodes ls`.

```sh
bp admin nodes list [options] [search]
```

The search is looked for in the names. The load is the devices of an SFU, or the relays of a TURN server, out of its capacity. In the interactive mode, a view: Enter shows a node, n registers one, e changes one, x drains one, a puts one back in service, r replaces a key, d deletes one.

| Flag                   | Does                                             |
| ---------------------- | ------------------------------------------------ |
| `--limit, -L <number>` | shows at most this number of items (default: 30) |
| `--all`                | shows every item, fetching all the pages         |
| `--type <type>`        | only those of this type: sfu or turn             |

## bp admin nodes show

Show a node and its load.

```sh
bp admin nodes show [options] <node>
```

## bp admin nodes create

Register an SFU or a TURN server, and get its key.

Shorter: `bp admin nodes add`.

```sh
bp admin nodes create [options] <sfu|turn> <name>
```

An SFU needs `--url` and `--capacity`, a TURN server `--turn-url` and `--capacity`. It starts no server: start it with the variables shown, which go to the standard output, so that > node.env keeps them. The key is shown only once. Without an argument in the interactive mode, a form.

| Flag                   | Does                                                                                  |
| ---------------------- | ------------------------------------------------------------------------------------- |
| `--url <address>`      | the address of an SFU, in wss:// or ws://                                             |
| `--turn-url <address>` | an address of a TURN server, in turn: or turns: (repeat it, 8 at most)                |
| `--capacity <number>`  | the most devices of an SFU, or relays of a TURN server, that its host takes: a number |
| `--region <text>`      | where it is, as a text for the administrators                                         |
| `--draining`           | gives it nothing until `bp adm nodes activate`, to check it first                     |

## bp admin nodes update

Change the name, addresses, capacity or region of a node.

Shorter: `bp admin nodes edit`.

```sh
bp admin nodes update [options] <node>
```

Only what is given changes; the `--turn-url` given replace all those it has, and an empty `--region` clears it. Its type can’t change. Without a flag in the interactive mode, a form.

| Flag                   | Does                                                                                  |
| ---------------------- | ------------------------------------------------------------------------------------- |
| `--name <name>`        | its new name                                                                          |
| `--url <address>`      | the address of an SFU, in wss:// or ws://                                             |
| `--turn-url <address>` | an address of a TURN server, in turn: or turns: (repeat it, 8 at most)                |
| `--capacity <number>`  | the most devices of an SFU, or relays of a TURN server, that its host takes: a number |
| `--region <text>`      | where it is, as a text for the administrators                                         |

## bp admin nodes drain

Stop giving a node new calls, or new relays; those it has go on.

```sh
bp admin nodes drain [options] <node>
```

People can still join the calls it has. With `--wait`, it ends well once nothing uses the node: its server can then be stopped. A TURN server stays in use for a minute at least.

| Flag                    | Does                                                                                            |
| ----------------------- | ----------------------------------------------------------------------------------------------- |
| `--wait`                | waits until nothing uses it                                                                     |
| `--max-wait <duration>` | with `--wait`, fails after this duration (30m, 2h) when it is still in use; no limit by default |

## bp admin nodes activate

Put a node that was drained back in service.

```sh
bp admin nodes activate [options] <node>
```

## bp admin nodes replace-key

Give a node a new key.

```sh
bp admin nodes replace-key [options] <node>
```

The key it has works until the new one is first used: restart its server with the variables shown, which go to the standard output. Restarting an SFU cuts its calls: drain it first. The key is shown only once.

| Flag         | Does                                                  |
| ------------ | ----------------------------------------------------- |
| `--drop-old` | for a key that leaked: refuses the one it has at once |

## bp admin nodes delete

Delete a node nothing uses.

Shorter: `bp admin nodes rm`.

```sh
bp admin nodes delete [options] <node>
```

Drain it first. Its server isn’t stopped, but can no longer connect. `--yes` answers the question; it never ends calls: only `--force` does.

| Flag      | Does                                                             |
| --------- | ---------------------------------------------------------------- |
| `--force` | deletes it even in use, which ends its calls, or cuts its relays |

## bp admin nodes keys

Show the state of the keys of the calls, never the keys.

```sh
bp admin nodes keys [options]
```

room signs the tokens that let devices in the calls, turn the credentials of the TURN servers. Each is replaced by itself from time to time.

## bp admin nodes rotate-key

Replace a key of the calls.

```sh
bp admin nodes rotate-key [options] <room|turn>
```

No call is cut: the previous key works for an hour more once every node has the new one. With `--drop-old`, for a key that leaked, the previous ones are refused at once, after a confirmation.

| Flag         | Does                                                                                                                    |
| ------------ | ----------------------------------------------------------------------------------------------------------------------- |
| `--drop-old` | refuses the previous keys at once: the devices in a call reconnect (room), or lose their relay within 10 minutes (turn) |
