---
title: Administer an instance with bp
description: For instance administrators. Workspaces, accounts, plans, storages and settings of the whole server, from the terminal.
sidebar: { order: 13 }
---

An **instance** is a server of BusyPeople, with all its workspaces. This page is for its administrators. What each thing means is in [Administer an instance](../../instance/look-after-an-instance/); here are the commands.

## Sign in to the administration

It is a session of its own, besides those of your workspaces:

```sh
bp auth instance admin.example.com
```

`bp admin` then acts on the instance of the current workspace. You look after several? Say which one: `bp -w admin.example.com admin workspaces list`.

## Workspaces

```sh
bp admin workspaces list
bp admin workspaces create "Book club" --owner zoe@example.com
bp admin workspaces show book-club
```

```text
workspace Book club created, with zoe@example.com as its admin: https://book-club.example.com
```

`--owner` takes someone who already has an account. Nobody else is in the workspace at first, not even you.

| You want to                  | Type                                                           |
| ---------------------------- | -------------------------------------------------------------- |
| Change its name, its address | `bp admin workspaces update book-club --name "Reading club"`   |
| Stop changes, keep reading   | `bp admin workspaces update book-club --state read-only`       |
| Delete it                    | `bp admin workspaces delete book-club`                         |
| Bring it back                | `bp admin workspaces restore book-club`                        |
| See the deleted ones         | `bp admin workspaces list --deleted`                           |
| Manage who is in it          | `bp admin workspaces members list book-club`                   |
| Name an admin                | `bp admin workspaces admins grant book-club karim@example.com` |
| Send an invitation again     | `bp admin workspaces members resend acme ada@example.com`      |

A deleted workspace is kept for 30 days, unless the instance is set otherwise. Then everything in it is gone.

## Users

```sh
bp admin users create "Ada Lovelace <ada@example.com>" --workspace acme
bp admin users list ada
bp admin users show ada@example.com
```

The new user must join at least one workspace, and receives an invitation. When the server sends no email, `bp` gives you the link.

| You want to                                | Type                                                     |
| ------------------------------------------ | -------------------------------------------------------- |
| Block an account                           | `bp admin users update ada@example.com --disabled`       |
| Let them in again                          | `bp admin users update ada@example.com --disabled=false` |
| Sign them out everywhere                   | `bp admin users sign-out ada@example.com`                |
| Change their name                          | `bp admin users names ada@example.com --last-name King`  |
| Remove a second step they lost             | `bp admin users reset-mfa ada@example.com`               |
| Make them an administrator of the instance | `bp admin users update ada@example.com --instance-admin` |

> [!WARNING]
> Before `reset-mfa`, make sure that the request really comes from that person, by calling them for example.

## Settings

```sh
bp admin settings list --changed
bp admin settings list mail
bp admin settings get workspaces.workspaces.purge_days
bp admin settings set workspaces.workspaces.purge_days 60
```

Secrets are hidden, and `bp` never takes one on the command line: it asks for it, or reads it with `--stdin`. The settings are explained in [Settings of an instance](../../instance/settings/).

## Limits, storages and sign-in

```sh
bp admin plans create Small --users 20 --storage 10GB --feature all
bp admin workspaces update book-club --plan Small
```

A **plan** says what a workspace may use. A feature that you don't name is turned off, so `--feature all` keeps them all. Without a plan, a workspace has no limit. See [Limits](../../instance/limits/).

```sh
bp admin storages list
bp admin storages validate files      # writes and deletes a test file
bp admin providers list               # Google, Apple, Microsoft, LinkedIn, GitHub
bp admin providers set google --client-id 1234.apps.example.com
bp admin providers on google
```

See [Storages](../../instance/storages/) and [Sign-in providers](../../instance/sign-in-providers/).

## A member's data

On their written request, you can export or erase what a member has in a workspace. Both are written to the admin log:

```sh
bp admin workspaces export-member acme ada@example.com
bp admin workspaces erase-member acme ada@example.com
```

The first gives you an archive to hand to them. The second is final, and asks twice.

## Try it yourself

This changes nothing:

1. `bp admin workspaces list`: every workspace, with its plan and its state.
2. `bp admin users list`: those marked **invited** never came in.
3. `bp admin settings list --changed`: what makes your instance different.

## Go further

- **Full screen:** the lists of `bp admin` open a view with keys to create, change and delete.
- **What has no command** goes through the API: `bp api admin GET /settings`, for example. See [Call the API](../scripts/#call-the-api).

## Where to go next

- [Use bp in scripts](../scripts/)
- Reference: [`bp admin`](../reference/admin/)
