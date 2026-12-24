---
# Written by `pnpm commands` from the help of bp: don’t edit it.
title: 'bp workspace'
description: 'Manage the workspace.'
editUrl: false
sidebar: { order: 27 }
---

Manage the workspace.

Shorter: `bp wsp`.

| Command                                                           | Does                                                                         |
| ----------------------------------------------------------------- | ---------------------------------------------------------------------------- |
| [`bp workspace show`](#bp-workspace-show)                         | Show the workspace, and for its admins what its plan allows                  |
| [`bp workspace update`](#bp-workspace-update)                     | Change the name and the description of the workspace                         |
| [`bp workspace settings`](#bp-workspace-settings)                 | Read and change the settings of the workspace                                |
| [`bp workspace settings list`](#bp-workspace-settings-list)       | List the settings, with their values                                         |
| [`bp workspace settings get`](#bp-workspace-settings-get)         | Show a setting: its value, what it does and what it takes                    |
| [`bp workspace settings set`](#bp-workspace-settings-set)         | Change a setting, or give it back its default                                |
| [`bp workspace work-hours`](#bp-workspace-work-hours)             | Read and set the working days and hours                                      |
| [`bp workspace work-hours get`](#bp-workspace-work-hours-get)     | Show the working hours, and what is refused outside of them                  |
| [`bp workspace work-hours set`](#bp-workspace-work-hours-set)     | Change the working hours, the time zone and who is exempt                    |
| [`bp workspace activity`](#bp-workspace-activity)                 | Show what changed in the workspace, newest first                             |
| [`bp workspace domains`](#bp-workspace-domains)                   | Prove the email domains of the workspace                                     |
| [`bp workspace domains list`](#bp-workspace-domains-list)         | List the domains, and the DNS record that proves each                        |
| [`bp workspace domains add`](#bp-workspace-domains-add)           | Add a domain, and show the DNS record that proves it                         |
| [`bp workspace domains verify`](#bp-workspace-domains-verify)     | Look for the DNS record of a domain, which verifies it                       |
| [`bp workspace domains delete`](#bp-workspace-domains-delete)     | Remove a domain                                                              |
| [`bp workspace idp`](#bp-workspace-idp)                           | Manage the workspace’s own identity providers (OpenID Connect, SAML, LDAP)   |
| [`bp workspace idp list`](#bp-workspace-idp-list)                 | List the identity providers                                                  |
| [`bp workspace idp show`](#bp-workspace-idp-show)                 | Show an identity provider: its configuration, and the URLs to register there |
| [`bp workspace idp add`](#bp-workspace-idp-add)                   | Add an identity provider                                                     |
| [`bp workspace idp update`](#bp-workspace-idp-update)             | Change an identity provider, turn it on or off                               |
| [`bp workspace idp test`](#bp-workspace-idp-test)                 | Check that the server reaches an LDAP directory, and finds a user there      |
| [`bp workspace idp delete`](#bp-workspace-idp-delete)             | Remove an identity provider                                                  |
| [`bp workspace emoji`](#bp-workspace-emoji)                       | Manage the custom emoji, written :shortcode:                                 |
| [`bp workspace emoji list`](#bp-workspace-emoji-list)             | List the custom emoji, with their pictures                                   |
| [`bp workspace emoji add`](#bp-workspace-emoji-add)               | Add a custom emoji                                                           |
| [`bp workspace emoji delete`](#bp-workspace-emoji-delete)         | Delete a custom emoji                                                        |
| [`bp workspace encryption`](#bp-workspace-encryption)             | What the workspace allows of its private chats, end-to-end encrypted         |
| [`bp workspace encryption get`](#bp-workspace-encryption-get)     | Show whether there are private chats, and how their keys are recovered       |
| [`bp workspace encryption set`](#bp-workspace-encryption-set)     | Change what the workspace allows of its private chats                        |
| [`bp workspace read-first`](#bp-workspace-read-first)             | The pages newcomers read first: of the workspace, a group or a project       |
| [`bp workspace read-first list`](#bp-workspace-read-first-list)   | List the pages to read first, in their order                                 |
| [`bp workspace read-first pin`](#bp-workspace-read-first-pin)     | Add pages to read first, at the end of the list                              |
| [`bp workspace read-first unpin`](#bp-workspace-read-first-unpin) | Take pages out of the pages to read first                                    |
| [`bp workspace read-first order`](#bp-workspace-read-first-order) | Order the pages to read first                                                |

## bp workspace show

Show the workspace, and for its admins what its plan allows.

```sh
bp workspace show [options]
```

A plan is set by the admins of the instance; without one, nothing is limited.

## bp workspace update

Change the name and the description of the workspace.

```sh
bp workspace update [options]
```

For the admins of the workspace. `--description` "" clears it. The address is changed by the admins of the instance.

| Flag                          | Does                |
| ----------------------------- | ------------------- |
| `--name <name>`               | the new name        |
| `--description <description>` | the new description |

## bp workspace settings

Read and change the settings of the workspace.

## bp workspace settings list

List the settings, with their values.

Shorter: `bp workspace settings ls`.

```sh
bp workspace settings list [options]
```

In the interactive mode, Enter changes the setting selected, and d gives it back its default.

| Flag                    | Does                                                 |
| ----------------------- | ---------------------------------------------------- |
| `--category <category>` | only those of this category, the start of their keys |
| `--changed`             | only those the workspace changed                     |

## bp workspace settings get

Show a setting: its value, what it does and what it takes.

```sh
bp workspace settings get [options] <setting>
```

In a script, prints the value alone.

## bp workspace settings set

Change a setting, or give it back its default.

```sh
bp workspace settings set [options] <setting> [value]
```

For the admins of the workspace. on and off are the values of a switch; `bp wsp settings get` shows what another one takes.

| Flag        | Does                            |
| ----------- | ------------------------------- |
| `--default` | gives it back its default value |

## bp workspace work-hours

Read and set the working days and hours.

Shorter: `bp workspace hours`.

## bp workspace work-hours get

Show the working hours, and what is refused outside of them.

```sh
bp workspace work-hours get [options]
```

## bp workspace work-hours set

Change the working hours, the time zone and who is exempt.

```sh
bp workspace work-hours set [options]
```

For the admins of the workspace. Only what is given changes: `--day` mon-fri=09:00-12:00,14:00-18:00 `--day` sat=off. What is refused outside of these hours is in the settings workhours.restrict\_\*.

| Flag                      | Does                                                                                 |
| ------------------------- | ------------------------------------------------------------------------------------ |
| `--day <day>`             | the hours of a day, or of several: mon=09:00-18:00, mon-fri=..., sat=off; repeatable |
| `--timezone, --tz <zone>` | the time zone of the workspace, such as Europe/Paris                                 |
| `--add-exempt <member>`   | a member nothing is refused to; repeatable                                           |
| `--rm-exempt <member>`    | a member no longer exempt; repeatable                                                |

## bp workspace activity

Show what changed in the workspace, newest first.

Shorter: `bp workspace act`.

```sh
bp workspace activity [options]
```

In the projects I am a member of and the pages I can open: tasks, sprints, milestones, pages, and the members who joined.

| Flag                   | Does                                                                |
| ---------------------- | ------------------------------------------------------------------- |
| `--limit, -L <number>` | shows at most this number of items (default: 30)                    |
| `--all`                | shows every item, fetching all the pages                            |
| `--since <time>`       | only what happened since this time: 7d, yesterday, 2026-12-01...    |
| `--kind <kind>`        | only this kind of event, or its first word: task, page.published... |

## bp workspace domains

Prove the email domains of the workspace.

The workspace’s own identity providers (`bp wsp idp`) only sign in emails of its verified domains.

## bp workspace domains list

List the domains, and the DNS record that proves each.

Shorter: `bp workspace domains ls`.

```sh
bp workspace domains list [options]
```

## bp workspace domains add

Add a domain, and show the DNS record that proves it.

```sh
bp workspace domains add [options] <domain>
```

Add the TXT record to the domain’s DNS, then run `bp wsp domains verify`.

## bp workspace domains verify

Look for the DNS record of a domain, which verifies it.

```sh
bp workspace domains verify [options] <domain>
```

A new record may take a while to be seen. It is checked again every day: keep it.

## bp workspace domains delete

Remove a domain.

Shorter: `bp workspace domains rm`.

```sh
bp workspace domains delete [options] <domain>
```

## bp workspace idp

Manage the workspace’s own identity providers (OpenID Connect, SAML, LDAP).

For the admins of the workspace. They sign in the emails of its verified domains: see `bp wsp domains`. The configuration is JSON with comments, written in my editor, or given with `--file` (- for stdin): never as flags, since it has secrets.

## bp workspace idp list

List the identity providers.

Shorter: `bp workspace idp ls`.

```sh
bp workspace idp list [options]
```

## bp workspace idp show

Show an identity provider: its configuration, and the URLs to register there.

```sh
bp workspace idp show [options] <idp>
```

## bp workspace idp add

Add an identity provider.

```sh
bp workspace idp add [options]
```

Opens my editor on the configuration to fill in; `--file` gives it already written, such as {"kind": "oidc", "name": "Example", "oidc": {"issuer": ..., "client_id": ..., "client_secret": ...}}. A flag replaces what it says. Register at the provider the URLs it then shows, and turn it on: `bp wsp idp update` \<idp> `--enabled` on.

| Flag                    | Does                                                                    |
| ----------------------- | ----------------------------------------------------------------------- |
| `--kind <kind>`         | the kind of provider: oidc, saml or ldap                                |
| `--name <name>`         | the name on the sign-in button                                          |
| `--enabled <on or off>` | lets members sign in with it: on or off                                 |
| `--file, -F <path>`     | reads the configuration from this path, JSON with comments; - for stdin |

## bp workspace idp update

Change an identity provider, turn it on or off.

```sh
bp workspace idp update [options] <idp>
```

With `--name` and `--enabled` alone, changes only them. Otherwise opens my editor on its configuration, or reads `--file`, with only what changes. The secrets aren’t shown: those left out stay.

| Flag                    | Does                                                                    |
| ----------------------- | ----------------------------------------------------------------------- |
| `--name <name>`         | the name on the sign-in button                                          |
| `--enabled <on or off>` | lets members sign in with it: on or off                                 |
| `--file, -F <path>`     | reads the configuration from this path, JSON with comments; - for stdin |

## bp workspace idp test

Check that the server reaches an LDAP directory, and finds a user there.

```sh
bp workspace idp test [options] <idp>
```

Changes nothing, whether the provider is on or off. Only for LDAP.

| Flag              | Does                                 |
| ----------------- | ------------------------------------ |
| `--email <email>` | looks for the user of this email too |

## bp workspace idp delete

Remove an identity provider.

Shorter: `bp workspace idp rm`.

```sh
bp workspace idp delete [options] <idp>
```

## bp workspace emoji

Manage the custom emoji, written :shortcode:.

For the admins of the workspace; members too, for theirs, when its settings let them (workspace.custom_emoji_members).

## bp workspace emoji list

List the custom emoji, with their pictures.

Shorter: `bp workspace emoji ls`.

```sh
bp workspace emoji list [options]
```

## bp workspace emoji add

Add a custom emoji.

```sh
bp workspace emoji add [options] <shortcode> <file>
```

The shortcode has 2 to 32 lowercase letters, digits, \_ or -. The picture is a square JPEG, PNG, WebP or GIF that doesn’t move, of 32 to 512 pixels a side, up to 256 KB; - reads it from stdin. An emoji is never changed, only deleted.

## bp workspace emoji delete

Delete a custom emoji.

Shorter: `bp workspace emoji rm`.

```sh
bp workspace emoji delete [options] <shortcode>
```

The reactions with it go too, and its shortcode can never be used again.

## bp workspace encryption

What the workspace allows of its private chats, end-to-end encrypted.

Shorter: `bp workspace enc`.

## bp workspace encryption get

Show whether there are private chats, and how their keys are recovered.

```sh
bp workspace encryption get [options]
```

## bp workspace encryption set

Change what the workspace allows of its private chats.

```sh
bp workspace encryption set [options]
```

For the admins of the workspace. Without private chats, none can be created, and those there are can’t be used until they are allowed again; nothing is deleted. The strength of the master password counts for those chosen from then on.

| Flag                          | Does                                                                                                   |
| ----------------------------- | ------------------------------------------------------------------------------------------------------ |
| `--private-chats <on or off>` | allows direct chats, groups and private channels: on or off                                            |
| `--recovery <on or off>`      | lets members get their private chats back from the key backup, without any of their devices: on or off |
| `--min-entropy <bits>`        | how strong the master password of the key backups must be, in bits                                     |

## bp workspace read-first

The pages newcomers read first: of the workspace, a group or a project.

Shorter: `bp workspace rf`.

The workspace’s list by default; `--group` for a group of members, `--project` for a project’s members. Pinning, unpinning and ordering take a workspace admin.

## bp workspace read-first list

List the pages to read first, in their order.

Shorter: `bp workspace read-first ls`.

```sh
bp workspace read-first list [options]
```

| Flag                      | Does                                                         |
| ------------------------- | ------------------------------------------------------------ |
| `--group <group>`         | the pages of this group of members                           |
| `--project, -p <project>` | the pages of this project’s members                          |
| `--all`                   | every pinned page, those I can’t open too (workspace admins) |

## bp workspace read-first pin

Add pages to read first, at the end of the list.

```sh
bp workspace read-first pin [options] <page...>
```

| Flag                      | Does                                |
| ------------------------- | ----------------------------------- |
| `--group <group>`         | the pages of this group of members  |
| `--project, -p <project>` | the pages of this project’s members |

## bp workspace read-first unpin

Take pages out of the pages to read first.

```sh
bp workspace read-first unpin [options] <page...>
```

| Flag                      | Does                                |
| ------------------------- | ----------------------------------- |
| `--group <group>`         | the pages of this group of members  |
| `--project, -p <project>` | the pages of this project’s members |

## bp workspace read-first order

Order the pages to read first.

```sh
bp workspace read-first order [options] <page...>
```

The pages given come first, in this order; the other pinned pages keep their order after them.

| Flag                      | Does                                |
| ------------------------- | ----------------------------------- |
| `--group <group>`         | the pages of this group of members  |
| `--project, -p <project>` | the pages of this project’s members |
