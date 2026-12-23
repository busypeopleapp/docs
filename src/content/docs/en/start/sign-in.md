---
title: Sign in
description: Sign in with a password, a Google or company account, and a second factor, and what to do when it fails.
sidebar: { order: 4 }
---

Signing in is telling BusyPeople who you are, so that it opens your workspace and nobody else's account.

Open the address of your workspace, such as `https://acme.example.com`. If you aren't signed in, the **Welcome back** page opens.

What it shows depends on your workspace: administrators choose the ways to sign in. You may see only some of those below.

## With your password

1. Type your email address in **Email**: the one your invitation was sent to.
2. Type your **Password**.
3. If the device is yours, tick **Keep me signed in**. The page says for how many days.
4. Click **Sign in**.

> [!WARNING]
> On a computer that other people use, leave **Keep me signed in** unticked, and log out when you have finished: **Settings**, then **Log out**.

If a **Sign in with** list appears under your password, your organization has its own directory of accounts. Leave it as it is, unless your administrator told you what to choose.

## With an account you already have

Under the form, there may be buttons such as **Continue with Google**, or **Sign in with** followed by the name of your organization.

1. Click the button.
2. Sign in on the page that opens, as you usually do there.
3. You come back to BusyPeople, signed in.

This opens the BusyPeople account that has the same email address: you must have been invited and have [activated your account](../activate-your-account/) first.

**Your Google or Microsoft account has another address?** Link it once:

1. Sign in with your password.
2. Open **Settings**, then **Security**.
3. Under **Linked accounts**, click **Link**, with the name of the provider.

## The second step

A **second factor** is a second proof that it's really you, on top of your password: something you have, such as your phone or a small key. It's like a bank card, which needs both the card and its code. Someone who steals your password still can't get in.

If you added one to your account, BusyPeople asks for it after your password.

| What you use                    | What to do                                                                                                |
| ------------------------------- | --------------------------------------------------------------------------------------------------------- |
| **A security key or a passkey** | Click **Use your security key**, then follow your browser: touch the key, or use your fingerprint or face |
| **An authenticator app**        | Open the app on your phone, and type the 6-digit code it shows. It changes every 30 seconds               |
| **A recovery code**             | You don't have your phone or your key: click **Use a recovery code**, and type one of those you saved     |

Tick **Trust this browser**, when it is offered, so that you aren't asked again on this device for some days. Do it only on a device of yours.

You have five minutes and five tries. After that, sign in again from the start.

> [!NOTE]
> Your workspace may require a second factor. If you have none, the **Add a second factor** page opens when you sign in: add an authenticator app or a security key to continue. Then save your recovery codes in a safe place: they are your way in if you lose your phone.

## Try it yourself

Protect your account with an authenticator app. You need your phone, with an app such as Google Authenticator, Microsoft Authenticator or 1Password.

1. In BusyPeople, open **Settings**, then **Security**.
2. Under **Second factors**, click **Add an authenticator app**. BusyPeople may first ask you to confirm that it's you.
3. In the app on your phone, scan the QR code on the screen.
4. Type the code your phone shows in **Code the app shows**, and click **Add the app**.
5. BusyPeople shows your **recovery codes**. Save them somewhere other than your phone, then click **I saved them**.

It worked if the app is now in the list of your second factors. The next time you sign in, BusyPeople asks for a code. To go back, click **Remove** next to it.

## Go further

- **How long you stay signed in.** With **Keep me signed in**, you are signed out after 31 days without opening BusyPeople. Without it, one hour after you stop using it. The administrators of your instance can change both.
- **Recovery codes.** You get ten, and each works once. **Security** shows how many are left, and makes new ones: the old ones then stop working.
- **Trusted browsers.** 30 days, unless your workspace's admins changed it or turned it off. The list is in **Security**, where **Forget** removes one. To know more, see [Protect your account](../../account/protect-your-account/).
- **Security keys and passkeys.** One key works in all the workspaces of the instance.
- **Your sessions.** **Security** also lists every place where you are signed in. Sign out a device you don't recognize, then change your password. See [See where you are signed in](../../account/sessions/).

## You can't sign in

| What the page says                                             | What it means, and what to do                                                                              |
| -------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- |
| Your email or your password is refused                         | Check the address and the capital letters. Then [recover your password](../recover-your-password/)         |
| "Your account isn't activated yet."                            | You haven't chosen a password yet: open the link in [your invitation](../activate-your-account/)           |
| "Too many attempts."                                           | Wait for the time shown, then try again                                                                    |
| "This workspace signs you in with its identity provider."      | Passwords are off here: use the **Sign in with** button of your organization                               |
| "Your email address is not in a domain this workspace allows." | The workspace accepts only some addresses, often its company's: ask an administrator                       |
| "No account here uses this … account."                         | You weren't invited with that address. Sign in with your password, and link the account as explained above |
| "This workspace offers no way to sign in yet."                 | Nothing on your side: tell an administrator                                                                |

You lost both your second factor and your recovery codes? Ask an administrator of the instance: they can reset your second factors.

## Where to go next

- [Take a tour of the screen](../tour/)
- [Recover a lost password](../recover-your-password/)
- [You can't sign in](../../fix/cannot-sign-in/), step by step
