---
title: Set up encryption, and don't lose your messages
description: Prepare your browser for private chats, add your other devices, make a backup, and know what to do if you lose one.
sidebar: { order: 8 }
---

Read and write private chats on all your devices, and never lose them.

## What is end-to-end encryption?

**To encrypt** is to turn a text into something unreadable, that only the right key can turn back. With **end-to-end** encryption, the keys are only on the devices of the people who talk. BusyPeople carries the messages without being able to read them, as the post carries a sealed letter.

It protects:

| Encrypted                                        | Not encrypted this way                                      |
| ------------------------------------------------ | ----------------------------------------------------------- |
| Direct messages, groups and **private** channels | **Public** and **closed** channels, and the topics of tasks |
| Their files and their voice messages             | Calls, even when started from a private chat                |

There is nothing to do for each message. You only prepare each device once.

**Your keys are your responsibility.** Nobody else has them: not your administrator, not the people who run the server. If you lose them all, nobody can open your old messages for you. This page helps you avoid that, in three steps:

1. **Set up** encryption on your first device.
2. **Make a backup** of your keys: do it the same day.
3. **Add** your other devices.

## 1. Set up your first device

1. Open **Settings** in the icon bar, then **Encryption**.
2. Under **Name of this device**, keep the name suggested, or write one you will recognize: "Office computer".
3. Click **Set up**.

The page now says **Encryption is set up**. You can write to people, and they can write to you. This browser works for all your workspaces of the same instance.

![The page Encryption: encryption is set up, the key backup is made, and the list shows three devices with a button to revoke each one.](../../../../assets/screenshots/en/chats/encryption-light.webp)
![The page Encryption: encryption is set up, the key backup is made, and the list shows three devices with a button to revoke each one.](../../../../assets/screenshots/en/chats/encryption-dark.webp)

## 2. Make a backup

A **key backup** is a copy of your keys, kept on the server in a safe that only you can open. You will need it the day you no longer have any device: broken computer, lost phone, browser cleared.

1. On the same page, under **Key backup**, click **Set up a backup**.
2. Choose a **master password**, and type it twice. It must be long: several words in a row work well. It isn't the password you sign in with.
3. Click **Continue**. Your **recovery key** appears. It opens the backup if you forget the master password.
4. Copy it or click **Download**, and keep it away from your devices: in a password manager, or on paper in a drawer.
5. Tick **I saved my recovery key**, and click **Done**.

> [!WARNING]
> The recovery key is shown only once, and nobody can reset the master password. If you lose both, the backup can't be opened.

From then on, your keys are saved as you go. If you already had several devices, open the backup on each of the others: under **Key backup**, type the master password and click **Open the backup**.

## 3. Add another device

You have the two devices in front of you, for example your office computer (already set up) and your laptop (new).

1. **On the new one,** open **Settings**, **Encryption**. Under **Link this device**, click **Show a link code**. A square code, a long text and some numbers appear.
2. **On the first one,** open the same page, and click **Add a device**.
3. Scan the square code with the camera, or open **Paste the code** and paste the long text.
4. **Compare the numbers** on the two screens. If they are the same, click **The numbers match, add it**. If they differ, click **Cancel**: someone may be trying to read your messages.

The new device finishes by itself in a few seconds. The code works for 10 minutes. After that, show a new one.

The new device then has to be added to each conversation. It happens by itself, when another member, or another of your devices, is online.

### Keep your old messages

**With a [key backup](#2-make-a-backup), a device added this way also reads the earlier messages.** It needs no password for that: your first device gives it what opens the backup.

**Without a backup,** it reads only the messages sent from now on. For the earlier ones, it shows "Sent before this device joined: it can not be read here." They can still be read on your other devices. So make the backup first, then add the device.

## You no longer have any device

If you made a backup:

1. On the new device, sign in, and open **Settings**, **Encryption**.
2. Under **Restore from your backup**, choose **My master password** or **My recovery key**, and type it.
3. Click **Restore**.

Your private chats and their earlier messages are back. You can write in each one as soon as another member is online.

**If you have no backup,** click **Make a new identity**, under **Start over**. You can use private chats again, but the earlier messages can't be read. The people who [verified](../verify-someone/) you will have to do it again.

## You lost a device, or no longer use it

1. On another device, open **Settings**, **Encryption**. Find it under **Your devices**.
2. Click **Revoke**. It will no longer receive new messages.
3. Say why:
    - **I no longer use it:** the device is removed from the list. That's all.
    - **It was lost or stolen:** BusyPeople also makes a new identity for you, so that nobody can use the old one. You then link your other devices again, and the people who verified you do it again.

## An example

Zoé sets up encryption on the office computer, and makes a backup. She puts the recovery key in her password manager. That evening, she adds her laptop with the code. A month later, the office computer breaks down, and her laptop is being repaired. She borrows a computer, restores the backup with her master password, and finds the group "Organizers" as she left it. When she gives the computer back, she revokes it.

## Try it yourself

Check that you are ready for a bad day:

1. Open **Settings**, **Encryption**.
2. **Key backup** must say "Your keys are backed up, encrypted". If not, make the backup now.
3. Find your recovery key where you put it. If you can't, click **Make a new recovery key**: the old one stops working.
4. Under **Your devices**, check that you know them all.

## Go further

- **A browser counts as a device.** Chrome and Firefox on the same computer are two devices. You can have 20.
- **Clearing the site's data** in your browser deletes the keys of this device. Signing in again isn't enough: link it, or restore the backup.
- **Private browsing** doesn't suit private chats: some browsers block what encryption needs, and all forget it when closed.
- **When you add or remove a device,** or restore your account, a line says so in your private chats. It lets the others notice something strange.
- **"Not signed by you"**, next to a device, means that you never added it. Revoke it.
- **Your administrator can** turn off private chats, or refuse that a workspace's private chats be restored from a backup. The page then tells you that their history stays unreadable on the restored device.
- **Your administrator can't** read your private chats, nor give you back your keys.
- **Under the hood:** the conversations use the standard protocol MLS (Messaging Layer Security).

## It doesn't work

| You see                                                       | Why, and what to do                                                                                                 |
| ------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------- |
| "This browser can not encrypt"                                | It's too old, or in private browsing. Use another one.                                                              |
| "Linking did not complete."                                   | The code expired. Click **Show a link code** again.                                                                 |
| "This code can not be used. Show a new one."                  | The code was already used, is older than 10 minutes, or was badly copied.                                           |
| "Too weak for a master password…"                             | Make it longer: four or five unrelated words, for example.                                                          |
| "This master password does not open the backup."              | Check the capitals. If you forgot it, choose **My recovery key**.                                                   |
| "This device can write once another member's device adds it…" | Wait for someone in the conversation to be online, or open BusyPeople on another of your devices.                   |
| "This device was revoked"                                     | You, or someone using your account, revoked it. If it was you, click **Add it back**. If not, change your password. |

## Where to go next

- [Verify someone's identity](../verify-someone/)
- [Direct messages and groups](../direct-messages-and-groups/)
- [You can't read private messages](../../fix/unreadable-messages/)
