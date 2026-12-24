---
title: Sign in with bp
description: Open your workspace from the terminal, use several workspaces, and sign out.
sidebar: { order: 3 }
---

You sign in once. `bp` then remembers you, as your browser does.

## Before you start

You need the address of your workspace, such as `acme.example.com`: it is in the address bar when you use the web app. See [Workspaces and addresses](../../start/workspaces/).

## Sign in

1. Type this, with your own address:

    ```sh
    bp auth workspace acme.example.com
    ```

2. Your browser opens. Sign in there as usual: password, Google, company account, second step.
3. The page **Sign in a BusyPeople app** names the workspace. Click **Open BusyPeople**: the terminal says **Signed in to Acme**.

`bp` never sees your password: only your browser does.

> [!WARNING]
> This page opens when you didn't run anything? Close it. Someone may be trying to use your account.

## Without a browser on this computer

On a server, or in a container, ask for a link instead:

```sh
bp auth workspace acme.example.com --no-browser
```

1. Open the link on any device, such as your phone, and sign in.
2. Click **Show the code**. The page shows three groups of four characters.
3. Type the whole code in the terminal, dashes included. It works for 10 minutes. A mistake? `bp` asks for it again.

## Check who you are

```sh
bp auth status
```

```text
Workspace: Acme (acme.example.com)
User: alice@example.com
Signed in with: password
Expires: 2027-01-24 05:56:27
```

## Several workspaces

Sign in to each one. `bp` works in the **current** workspace: the last one you signed in to, or the one you choose.

| You want to                          | Type                                                                            |
| ------------------------------------ | ------------------------------------------------------------------------------- |
| See your workspaces                  | `bp auth list`                                                                  |
| Change the current one               | `bp auth use acme.example.com`                                                  |
| Use another one for a single command | `bp -w club.example.com tasks mine`                                             |
| Give it a short name                 | `bp auth workspace club.example.com --alias club`, then `bp -w club tasks mine` |

## Sign out

```sh
bp auth logout        # the current workspace
bp auth logout --all  # all of them
```

You lost the computer? End its session from another one: in the web app, [Sessions](../../account/sessions/), or [with `bp`](../your-account/#where-you-are-signed-in). The session of `bp` is named after the computer.

## Go further

- **How long it lasts:** 31 days without use. `bp` renews the session as you use it, so once a month is enough to stay signed in.
- **Where the session is kept:** in the keychain of your system. When there is none, in the `tokens` folder of `bp`, that only you can read; `bp` then tells you.
- **The name of the computer** is shown in your sessions. `bp config set device-name none` stops sending it.
- **Administrators of an instance** sign in separately to its administration, with `bp auth instance admin.example.com`: see [Administer an instance](../administer-an-instance/).
- **In a script,** use a token instead: see [Use bp in scripts](../scripts/#sign-in-without-anyone-there).

## It doesn't work

| You see                                   | Why, and what to do                                                                                   |
| ----------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| **not signed in: run bp auth workspace…** | No workspace yet. Sign in as above.                                                                   |
| **the session of … ended**                | Too long without use, or it was ended elsewhere. Sign in again.                                       |
| **The code is wrong or has expired**      | Type it again, dashes included. More than 10 minutes went by? Open the link again to get another one. |
| **This code has expired**, in the browser | More than 10 minutes went by. Start again from the terminal.                                          |

## Where to go next

- [Type your first commands](../first-steps/)
