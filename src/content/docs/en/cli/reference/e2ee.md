---
# Written by `pnpm commands` from the help of bp: don’t edit it.
title: 'bp e2ee'
description: 'End-to-end encryption: this machine, my other devices, the key backup, verified people.'
editUrl: false
sidebar: { order: 26 }
---

End-to-end encryption: this machine, my other devices, the key backup, verified people.

Shorter: `bp enc`.

Private chats are encrypted from device to device: this machine reads them once it is one of my devices. `bp e2ee setup` makes it my first one; when I have others, `bp e2ee link` adds it to them, and `bp e2ee restore` does without them, from the key backup.

| Command                                                       | Does                                                                                                  |
| ------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| [`bp e2ee status`](#bp-e2ee-status)                           | Show this machine, my identity and devices, the key backup and what the workspace allows              |
| [`bp e2ee setup`](#bp-e2ee-setup)                             | Set encryption up, this machine being my first device                                                 |
| [`bp e2ee link`](#bp-e2ee-link)                               | Add this machine to my devices, approved from another one                                             |
| [`bp e2ee approve`](#bp-e2ee-approve)                         | Add another device to mine, from the code it shows                                                    |
| [`bp e2ee restore`](#bp-e2ee-restore)                         | Add this machine to my devices from the key backup, without another one                               |
| [`bp e2ee devices`](#bp-e2ee-devices)                         | My devices, which read my private chats                                                               |
| [`bp e2ee devices list`](#bp-e2ee-devices-list)               | List my devices                                                                                       |
| [`bp e2ee devices remove`](#bp-e2ee-devices-remove)           | Remove one of my devices: it no longer reads the new messages                                         |
| [`bp e2ee backup`](#bp-e2ee-backup)                           | The backup of my keys, to read my private chats again without any of my devices                       |
| [`bp e2ee backup status`](#bp-e2ee-backup-status)             | Show the key backup                                                                                   |
| [`bp e2ee backup setup`](#bp-e2ee-backup-setup)               | Make the key backup: choose a master password, get a recovery key                                     |
| [`bp e2ee backup password`](#bp-e2ee-backup-password)         | Change the master password                                                                            |
| [`bp e2ee backup recovery-key`](#bp-e2ee-backup-recovery-key) | Replace the recovery key: the former one no longer opens the backup                                   |
| [`bp e2ee backup remove`](#bp-e2ee-backup-remove)             | Delete the key backup                                                                                 |
| [`bp e2ee verify`](#bp-e2ee-verify)                           | Check that nobody stands between somebody and me, by comparing our safety code                        |
| [`bp e2ee unverify`](#bp-e2ee-unverify)                       | No longer show somebody as verified                                                                   |
| [`bp e2ee verifications`](#bp-e2ee-verifications)             | List the people I verified, and those whose identity changed since                                    |
| [`bp e2ee sync`](#bp-e2ee-sync)                               | Bring this machine up to date: its private chats, what others need to write to it, and the key backup |
| [`bp e2ee lock`](#bp-e2ee-lock)                               | Forget the passphrase of this machine’s keys, given to `bp e2ee unlock`                               |
| [`bp e2ee unlock`](#bp-e2ee-unlock)                           | Ask for the passphrase of this machine’s keys once, until I sign out of the system                    |
| [`bp e2ee reset`](#bp-e2ee-reset)                             | Start again with a new identity, this machine being its only device                                   |

## bp e2ee status

Show this machine, my identity and devices, the key backup and what the workspace allows.

Shorter: `bp e2ee st`.

```sh
bp e2ee status [options]
```

## bp e2ee setup

Set encryption up, this machine being my first device.

```sh
bp e2ee setup [options]
```

Makes my encryption identity, then the backup of its keys, opened by a master password I choose, or by the recovery key shown once.

| Flag            | Does                                                                     |
| --------------- | ------------------------------------------------------------------------ |
| `--name <name>` | the name of this machine among my devices (default: bp on its host name) |
| `--stdin`       | reads the master password from the standard input                        |
| `--no-backup`   | makes no key backup                                                      |

## bp e2ee link

Add this machine to my devices, approved from another one.

```sh
bp e2ee link [options]
```

Shows a code to scan or paste on a device that is set up: in the apps, Settings, Encryption, Add a device; in bp, `bp e2ee approve`. Waits until it approves, 10 minutes at most.

| Flag            | Does                                                                     |
| --------------- | ------------------------------------------------------------------------ |
| `--name <name>` | the name of this machine among my devices (default: bp on its host name) |

## bp e2ee approve

Add another device to mine, from the code it shows.

```sh
bp e2ee approve [options] <code>
```

It will read my private chats: only approve a device I hold, that shows the same digits. `--yes` doesn’t ask.

## bp e2ee restore

Add this machine to my devices from the key backup, without another one.

```sh
bp e2ee restore [options]
```

Asks for the master password, or for the recovery key with `--recovery-key`, and gets back the keys of the past messages. On a machine that is one of my devices already, only gets the keys back.

| Flag             | Does                                                                     |
| ---------------- | ------------------------------------------------------------------------ |
| `--recovery-key` | opens the backup with the recovery key                                   |
| `--stdin`        | reads the master password, or the recovery key, from the standard input  |
| `--name <name>`  | the name of this machine among my devices (default: bp on its host name) |

## bp e2ee devices

My devices, which read my private chats.

Shorter: `bp e2ee dev`.

## bp e2ee devices list

List my devices.

Shorter: `bp e2ee devices ls`.

```sh
bp e2ee devices list [options]
```

## bp e2ee devices remove

Remove one of my devices: it no longer reads the new messages.

Shorter: `bp e2ee devices rm`.

```sh
bp e2ee devices remove [options] <device>
```

A device is named by its name or its id. For one that was stolen, sign it out too: it keeps what it read already.

## bp e2ee backup

The backup of my keys, to read my private chats again without any of my devices.

The server keeps it encrypted: only the master password or the recovery key open it, and it never gets them.

## bp e2ee backup status

Show the key backup.

Shorter: `bp e2ee backup st`.

```sh
bp e2ee backup status [options]
```

## bp e2ee backup setup

Make the key backup: choose a master password, get a recovery key.

```sh
bp e2ee backup setup [options]
```

| Flag      | Does                                              |
| --------- | ------------------------------------------------- |
| `--stdin` | reads the master password from the standard input |

## bp e2ee backup password

Change the master password.

```sh
bp e2ee backup password [options]
```

| Flag      | Does                                                  |
| --------- | ----------------------------------------------------- |
| `--stdin` | reads the new master password from the standard input |

## bp e2ee backup recovery-key

Replace the recovery key: the former one no longer opens the backup.

```sh
bp e2ee backup recovery-key [options]
```

Asks for the master password, which stays the same, reads the whole backup, then sends it again.

| Flag      | Does                                              |
| --------- | ------------------------------------------------- |
| `--stdin` | reads the master password from the standard input |

## bp e2ee backup remove

Delete the key backup.

Shorter: `bp e2ee backup rm`.

```sh
bp e2ee backup remove [options]
```

## bp e2ee verify

Check that nobody stands between somebody and me, by comparing our safety code.

```sh
bp e2ee verify [options] <member>
```

Compare the code with the one their app shows, face to face or in a call. In scripts, the code is only shown, unless `--code` gives the one they see: the same marks them verified.

| Flag            | Does                                                       |
| --------------- | ---------------------------------------------------------- |
| `--code <code>` | the code they see: marks them verified when it is the same |

## bp e2ee unverify

No longer show somebody as verified.

```sh
bp e2ee unverify [options] <member>
```

## bp e2ee verifications

List the people I verified, and those whose identity changed since.

Shorter: `bp e2ee ver`.

```sh
bp e2ee verifications [options]
```

## bp e2ee sync

Bring this machine up to date: its private chats, what others need to write to it, and the key backup.

```sh
bp e2ee sync [options]
```

This machine joins the private chats where another device let it in, and lets in the devices their members added. The commands on a private chat do it for that chat, and `bp chat` for all of them while it is open.

## bp e2ee lock

Forget the passphrase of this machine’s keys, given to `bp e2ee unlock`.

```sh
bp e2ee lock [options]
```

Only on a system without a keychain, where a passphrase protects them.

## bp e2ee unlock

Ask for the passphrase of this machine’s keys once, until I sign out of the system.

```sh
bp e2ee unlock [options]
```

Only on a system without a keychain, where a passphrase protects them.

## bp e2ee reset

Start again with a new identity, this machine being its only device.

```sh
bp e2ee reset [options]
```

The last resort, without a device nor the backup: my other devices are removed, and the people who verified me are told that my identity changed. Asks first (`--yes` in scripts).

| Flag            | Does                                                                     |
| --------------- | ------------------------------------------------------------------------ |
| `--name <name>` | the name of this machine among my devices (default: bp on its host name) |
