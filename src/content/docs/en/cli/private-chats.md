---
title: Private chats with bp
description: Let the terminal read your direct messages, groups and private channels, which are encrypted.
sidebar: { order: 9 }
---

Direct chats, groups and private channels are **end-to-end encrypted**: only the devices of the people in the chat can read them, not the server. Think of a letter in a locked box, where each device has its own key. More in [Encryption](../../chats/encryption/).

For `bp`, your computer is a new device: it needs its key, once. Before that, you see **an encrypted message, which this machine can't read**.

## Add this computer to your devices

First, look where you stand:

```sh
bp e2ee status
```

| Your situation                                             | What to do                                |
| ---------------------------------------------------------- | ----------------------------------------- |
| You read your private chats in the web app                 | [Link this computer](#link-this-computer) |
| No other device at hand, but you know your master password | [Open your backup](#open-your-backup)     |
| You never set encryption up                                | [Set it up](#set-encryption-up)           |

### Link this computer

1. Type `bp e2ee link`. A code appears.
2. In the web app, open **Settings**, **Encryption**, and click **Add a device**. Scan the code, or open **Paste the code** and paste it.
3. Compare the digits on both screens. If they are the same, click **The numbers match, add it**. You have 10 minutes.

### Open your backup

Type `bp e2ee restore`, then your master password. You have the recovery key instead? Add `--recovery-key`. Your former messages come back too.

### Set encryption up

Type `bp e2ee setup`. Choose a **master password**, then note the **recovery key**: it is shown only once. One or the other brings your messages back if you lose your devices. Nobody can give them back to you, not even an administrator.

## Read and write

Then, private chats work as the others:

```sh
bp chat @karim@example.com
bp messages send @karim@example.com "See you at the hall"
bp chats dm zoe@example.com                                   # a new direct chat
bp chats group karim@example.com zoe@example.com --name Organizers
```

Right after you add the computer, `bp` may say that it **is not in the encryption of this chat yet**. The app of a member of the chat lets it in, the next time that it is open. Try again a little later.

## Check that you talk to the right person

```sh
bp e2ee verify karim@example.com
```

It shows a **safety code** of twelve groups of digits. Karim sees one in their app too. Compare them face to face, or in a call: if they are the same, nobody stands between you.

## Go further

- **Your devices:** `bp e2ee devices list`. A computer was stolen? `bp e2ee devices remove`, then [end its session](../your-account/#where-you-are-signed-in): it no longer reads what is new, but keeps what it had read.
- **Your backup:** `bp e2ee backup status`, `password` to change the master password, `recovery-key` to get a new recovery key.
- **Without a keychain,** on a server for example, `bp` asks you to choose a passphrase that protects the keys on this machine. `bp e2ee unlock` asks for it once until you sign out of the system. In a script, give it in `BP_E2EE_PASSPHRASE`.
- **You lost everything?** `bp e2ee reset` starts again with a new identity. The former messages can't be read any more, and your other devices are removed.
- **Your workspace may not allow** private chats, or their recovery: `bp workspace encryption get` tells.

## Where to go next

- [Encryption](../../chats/encryption/)
- Reference: [`bp e2ee`](../reference/e2ee/)
