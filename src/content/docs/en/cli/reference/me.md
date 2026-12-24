---
# Written by `pnpm commands` from the help of bp: don’t edit it.
title: 'bp me'
description: 'Show my profile, and manage my account: password, second factors, sessions, apps, data.'
editUrl: false
sidebar: { order: 25 }
---

Show my profile, and manage my account: password, second factors, sessions, apps, data.

Alone, shows my profile in this workspace. My encryption identity and my devices are in `bp e2ee`, my status in `bp presence`.

| Command                                                   | Does                                                                       |
| --------------------------------------------------------- | -------------------------------------------------------------------------- |
| [`bp me update`](#bp-me-update)                           | Change my position in the workspace, my language and my time zone          |
| [`bp me picture`](#bp-me-picture)                         | Set or remove my picture in this workspace                                 |
| [`bp me picture set`](#bp-me-picture-set)                 | Set my picture                                                             |
| [`bp me picture delete`](#bp-me-picture-delete)           | Remove my picture                                                          |
| [`bp me password`](#bp-me-password)                       | Change my password, or set a first one                                     |
| [`bp me confirm`](#bp-me-confirm)                         | Confirm it is me, for the changes that need a recent sign-in               |
| [`bp me sessions`](#bp-me-sessions)                       | See where I am signed in, and end sessions                                 |
| [`bp me sessions list`](#bp-me-sessions-list)             | List my sessions: this one first, then the last used                       |
| [`bp me sessions end`](#bp-me-sessions-end)               | End one of my sessions: it is signed out at once                           |
| [`bp me sessions end-others`](#bp-me-sessions-end-others) | End all my sessions but this one, in every workspace                       |
| [`bp me mfa`](#bp-me-mfa)                                 | Manage my second factors: authenticator app, security keys, recovery codes |
| [`bp me mfa list`](#bp-me-mfa-list)                       | List my second factors, and the browsers that skip them                    |
| [`bp me mfa totp`](#bp-me-mfa-totp)                       | Add an authenticator app                                                   |
| [`bp me mfa recovery-codes`](#bp-me-mfa-recovery-codes)   | Replace my recovery codes, and print the new ones                          |
| [`bp me mfa delete`](#bp-me-mfa-delete)                   | Remove a second factor, or stop trusting a browser                         |
| [`bp me identities`](#bp-me-identities)                   | Manage the sign-in providers linked to my account                          |
| [`bp me identities list`](#bp-me-identities-list)         | List the providers linked to my account                                    |
| [`bp me identities unlink`](#bp-me-identities-unlink)     | Unlink a provider: it no longer signs me in                                |
| [`bp me apps`](#bp-me-apps)                               | Manage the apps I connected to this workspace                              |
| [`bp me apps list`](#bp-me-apps-list)                     | List my connected apps, the latest first                                   |
| [`bp me apps calls`](#bp-me-apps-calls)                   | List what an app did as me, the latest first                               |
| [`bp me apps disconnect`](#bp-me-apps-disconnect)         | Disconnect an app: it loses its access at once                             |
| [`bp me setup`](#bp-me-setup)                             | Show what is left to set up for me in this workspace                       |
| [`bp me export`](#bp-me-export)                           | Get a copy of my data in this workspace                                    |
| [`bp me export create`](#bp-me-export-create)             | Ask for an export of my data                                               |
| [`bp me export list`](#bp-me-export-list)                 | List my exports, of every workspace, the latest first                      |
| [`bp me export download`](#bp-me-export-download)         | Download an export: the latest that is ready, or the one given             |
| [`bp me erase`](#bp-me-erase)                             | Leave this workspace for good, and erase my data from it                   |

## bp me update

Change my position in the workspace, my language and my time zone.

```sh
bp me update [options]
```

The position is the workspace’s; the language, that of the mails and calendar feeds, and the time zone follow me in all my workspaces. An empty value clears the position, or takes the time zone of the device: `--position` "". My name is changed by the admins of the workspace.

| Flag                  | Does                                                   |
| --------------------- | ------------------------------------------------------ |
| `--position <value>`  | what I do in the workspace, such as Designer           |
| `--locale <language>` | the language BusyPeople writes to me in, such as fr_FR |
| `--timezone <zone>`   | my time zone, such as Europe/Paris                     |

## bp me picture

Set or remove my picture in this workspace.

Shorter: `bp me pic`.

## bp me picture set

Set my picture.

```sh
bp me picture set [options] <file>
```

A square JPEG, PNG, WebP or GIF, of 128 to 2048 pixels a side, up to 5 MB; - reads it from stdin.

## bp me picture delete

Remove my picture.

Shorter: `bp me picture rm`.

```sh
bp me picture delete [options]
```

## bp me password

Change my password, or set a first one.

Shorter: `bp me pw`.

```sh
bp me password [options]
```

Asks for the current password and the new one, never taken from the command line: with `--stdin`, they are its first and second lines (the new one alone for an account without password). My other sessions end, unless `--keep-sessions`; this one stays.

| Flag              | Does                                        |
| ----------------- | ------------------------------------------- |
| `--stdin`         | reads the passwords from the standard input |
| `--keep-sessions` | keeps my other sessions open                |

## bp me confirm

Confirm it is me, for the changes that need a recent sign-in.

```sh
bp me confirm [options]
```

Good for five minutes. In a terminal, those changes ask for it by themselves; a script runs this first, with my password (`--stdin`) or a code of my authenticator app (`--code`). Otherwise the browser asks, with any method I sign in with.

| Flag            | Does                                                                             |
| --------------- | -------------------------------------------------------------------------------- |
| `--stdin`       | reads my password from the standard input                                        |
| `--code <code>` | a code of my authenticator app                                                   |
| `--browser`     | confirms in the browser, without asking how                                      |
| `--no-browser`  | don’t open the browser: open the link on any device, then type the code it shows |

## bp me sessions

See where I am signed in, and end sessions.

Shorter: `bp me ss`.

In every workspace. `bp auth logout` ends the one of this bp.

## bp me sessions list

List my sessions: this one first, then the last used.

Shorter: `bp me sessions ls`.

```sh
bp me sessions list [options]
```

| Flag                   | Does                                             |
| ---------------------- | ------------------------------------------------ |
| `--limit, -L <number>` | shows at most this number of items (default: 30) |
| `--all`                | shows every item, fetching all the pages         |

## bp me sessions end

End one of my sessions: it is signed out at once.

```sh
bp me sessions end [options] <session>
```

## bp me sessions end-others

End all my sessions but this one, in every workspace.

```sh
bp me sessions end-others [options]
```

Needs a recent sign-in: see `bp me confirm`.

## bp me mfa

Manage my second factors: authenticator app, security keys, recovery codes.

Security keys and passkeys are added in the web app: they need a browser. Changes need a recent sign-in: see `bp me confirm`.

## bp me mfa list

List my second factors, and the browsers that skip them.

Shorter: `bp me mfa ls`.

```sh
bp me mfa list [options]
```

## bp me mfa totp

Add an authenticator app.

```sh
bp me mfa totp [options]
```

Shows a QR code to scan with the app, and its key to type instead, then asks for a code the app shows (a line of the standard input in scripts). My first factor comes with recovery codes, shown only then.

| Flag            | Does                                                              |
| --------------- | ----------------------------------------------------------------- |
| `--name <name>` | the name of the app among my factors (default: Authenticator app) |

## bp me mfa recovery-codes

Replace my recovery codes, and print the new ones.

Shorter: `bp me mfa codes`.

```sh
bp me mfa recovery-codes [options]
```

## bp me mfa delete

Remove a second factor, or stop trusting a browser.

Shorter: `bp me mfa rm`.

```sh
bp me mfa delete [options] <factor>
```

By its name or its id. Without the last factor, the recovery codes and the trusted browsers go too.

## bp me identities

Manage the sign-in providers linked to my account.

Shorter: `bp me id`.

A provider is linked in the web app, in my preferences, or by signing in with it.

## bp me identities list

List the providers linked to my account.

Shorter: `bp me identities ls`.

```sh
bp me identities list [options]
```

## bp me identities unlink

Unlink a provider: it no longer signs me in.

```sh
bp me identities unlink [options] <provider>
```

By its name, or the id of the link. My last way to sign in can’t go: set a password first.

## bp me apps

Manage the apps I connected to this workspace.

An app, such as an assistant, acts as me with the access I gave it. It is named by its name, or its id.

## bp me apps list

List my connected apps, the latest first.

Shorter: `bp me apps ls`.

```sh
bp me apps list [options]
```

## bp me apps calls

List what an app did as me, the latest first.

```sh
bp me apps calls [options] <app>
```

| Flag                   | Does                                             |
| ---------------------- | ------------------------------------------------ |
| `--limit, -L <number>` | shows at most this number of items (default: 30) |
| `--all`                | shows every item, fetching all the pages         |

## bp me apps disconnect

Disconnect an app: it loses its access at once.

Shorter: `bp me apps rm`.

```sh
bp me apps disconnect [options] <app>
```

## bp me setup

Show what is left to set up for me in this workspace.

```sh
bp me setup [options]
```

The checklist of the web app’s home, each step read from what I did. One change at a time: skip a step, bring it back, hide the checklist (`--dismiss=false` shows it again), or start it over.

| Flag              | Does                          |
| ----------------- | ----------------------------- |
| `--skip <step>`   | skips this step               |
| `--unskip <step>` | brings this skipped step back |
| `--dismiss`       | hides the checklist           |
| `--reset`         | starts the checklist over     |

## bp me export

Get a copy of my data in this workspace.

A ZIP archive of what is mine: profile, messages, tasks, pages, files... It is built within minutes, and kept 7 days.

## bp me export create

Ask for an export of my data.

Shorter: `bp me export new`.

```sh
bp me export create [options]
```

A mail and a notification tell when it is ready. One an hour.

## bp me export list

List my exports, of every workspace, the latest first.

Shorter: `bp me export ls`.

```sh
bp me export list [options]
```

## bp me export download

Download an export: the latest that is ready, or the one given.

Shorter: `bp me export dl`.

```sh
bp me export download [options] [export]
```

To the current folder, or to the file or folder of `--output` (- for stdout). A file already there is replaced once confirmed (`--yes` in scripts).

| Flag                  | Does                                                   |
| --------------------- | ------------------------------------------------------ |
| `--output, -o <path>` | writes to this path: a file, a folder, or - for stdout |

## bp me erase

Leave this workspace for good, and erase my data from it.

```sh
bp me erase [options]
```

At once, and for good: my messages and comments are erased, what only I could see is deleted, and what I shared (pages, tasks, events) stays without my name. My account and my other workspaces stay. Export my data first with `bp me export create`. It asks twice: a question, then the workspace’s slug to type; a script gives `--yes` and `--confirm`.

| Flag               | Does                                                      |
| ------------------ | --------------------------------------------------------- |
| `--confirm <slug>` | the slug of the workspace, to confirm without being asked |
