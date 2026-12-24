---
# Written by `pnpm commands` from the help of bp: don’t edit it.
title: 'bp auth'
description: 'Sign in to workspaces and manage their sessions.'
editUrl: false
sidebar: { order: 3 }
---

Sign in to workspaces and manage their sessions.

Shorter: `bp a`.

Signs in through the browser, with any sign-in method of the workspace and its second factor. Sessions last 31 days without use. Tokens are kept in the OS keychain, or in the tokens folder of the config folder when there is none.

| Command                                   | Does                                                           |
| ----------------------------------------- | -------------------------------------------------------------- |
| [`bp auth workspace`](#bp-auth-workspace) | Sign in to a workspace and make it current                     |
| [`bp auth instance`](#bp-auth-instance)   | Sign in to the administration of an instance                   |
| [`bp auth list`](#bp-auth-list)           | List the workspaces signed in to, the current one marked       |
| [`bp auth use`](#bp-auth-use)             | Change the current workspace                                   |
| [`bp auth status`](#bp-auth-status)       | Show the user, workspace and session, and the server’s version |
| [`bp auth refresh`](#bp-auth-refresh)     | Refresh the session now                                        |
| [`bp auth logout`](#bp-auth-logout)       | Sign out: end the session on the server and forget it          |
| [`bp auth token`](#bp-auth-token)         | Print the session’s token, for scripts                         |

## bp auth workspace

Sign in to a workspace and make it current.

Shorter: `bp auth ws`.

```sh
bp auth workspace [options] <address>
```

Opens the workspace’s sign-in page in the browser; bp gets the session once you signed in. The address is the workspace’s, such as team.example.com. With `--no-browser`, open the link on any device and type the code the page shows.

| Flag             | Does                                                                             |
| ---------------- | -------------------------------------------------------------------------------- |
| `--no-browser`   | don’t open the browser: open the link on any device, then type the code it shows |
| `--alias <name>` | short name to give the workspace, for `--workspace`                              |

## bp auth instance

Sign in to the administration of an instance.

Shorter: `bp auth in`.

```sh
bp auth instance [options] <address>
```

Signs in on the instance’s administration host (admin.example.com), as an instance administrator; `bp admin` and bp api admin use this session. Any address of the instance will do: its administration host, its domain or a workspace.

| Flag           | Does                                                                             |
| -------------- | -------------------------------------------------------------------------------- |
| `--no-browser` | don’t open the browser: open the link on any device, then type the code it shows |

## bp auth list

List the workspaces signed in to, the current one marked.

Shorter: `bp auth ls`.

```sh
bp auth list [options]
```

## bp auth use

Change the current workspace.

Shorter: `bp auth u`.

```sh
bp auth use [options] <workspace>
```

## bp auth status

Show the user, workspace and session, and the server’s version.

Shorter: `bp auth st`.

```sh
bp auth status [options] [workspace]
```

## bp auth refresh

Refresh the session now.

```sh
bp auth refresh [options] [workspace]
```

## bp auth logout

Sign out: end the session on the server and forget it.

Shorter: `bp auth out`.

```sh
bp auth logout [options] [workspace]
```

| Flag    | Does                                     |
| ------- | ---------------------------------------- |
| `--all` | sign out of every workspace and instance |

## bp auth token

Print the session’s token, for scripts.

```sh
bp auth token [options] [workspace]
```

Prints the token of the session alone, for tools that call the API themselves (Authorization: Bearer). Anyone who has it acts as you: never share it.
