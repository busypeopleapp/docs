---
title: Your account with bp
description: Your profile, your password, your second step, your sessions and a copy of your data, from the terminal.
sidebar: { order: 11 }
---

```sh
bp me
```

This shows your profile in the workspace: name, email, role, position, language, time zone.

## Change your profile

```sh
bp me update --position "Head of events" --timezone Europe/Paris
bp me update --locale fr_FR
bp me picture set me.jpg
```

- The **position** is the one of this workspace. The language and the time zone follow you everywhere.
- The language is the one of the emails you receive. The one of `bp` itself is [separate](../preferences/#the-language).
- The **picture** must be square, from 128 to 2048 pixels a side, and 5 MB at most.
- Your **name** is changed by a workspace admin.

## Where you are signed in

```sh
bp -n me sessions list
bp me sessions end <session>
bp me sessions end-others
```

A **session** is a device or a browser where you are signed in. Replace `<session>` with its ID, in the first column. It is signed out at once. `end-others` ends all of them but this one, in every workspace.

## Password and second step

```sh
bp me password              # asks for the current one, then the new one
bp me mfa list              # your second steps
bp me mfa totp              # add an authenticator app: scan the code with it
bp me mfa recovery-codes    # new recovery codes, shown only once
```

A **second step** asks for a proof besides your password, such as a code from your phone: see [Protect your account](../../account/protect-your-account/). A security key or a passkey is added in the web app: it needs a browser.

Changing your password ends your other sessions, unless you add `--keep-sessions`.

> [!NOTE]
> Before a sensitive change, `bp` asks you to confirm that it is you: password, code, or browser. It then leaves you in peace for five minutes.

## Apps that act as you

```sh
bp me apps list
bp me apps calls Assistant        # what it did
bp me apps disconnect Assistant   # it loses its access at once
```

They are the [AI apps](../../account/connected-apps/) that you connected.

## A copy of your data

```sh
bp me export create
bp me export download --output ~/Desktop
```

The first command asks for the copy. An email and a notification tell you when it is ready, usually within minutes. The second one downloads it: a ZIP file with your profile, messages, tasks, pages and files. You can ask for one an hour, and it is kept for 7 days. See [Your data](../../account/your-data/).

> [!CAUTION]
> `bp me erase` makes you leave the workspace for good and erases your data from it. It asks twice, because there is no way back.

## Go further

- **Social sign-in:** `bp me identities list` shows the Google, Microsoft or other accounts linked to yours, and `unlink` removes one. You can't remove your last way to sign in.
- **Your first steps:** `bp me setup` shows what is left of the **Get set up** list.
- **Your encrypted devices** are in [Private chats](../private-chats/).

## Where to go next

- [Preferences of bp](../preferences/)
- Reference: [`bp me`](../reference/me/)
