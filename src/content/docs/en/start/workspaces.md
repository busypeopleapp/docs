---
title: Workspaces and addresses
description: What a workspace is, how to find the address of yours, and who does what in it.
sidebar: { order: 2 }
---

A **workspace** is your team's own space in BusyPeople. It has its members, its projects, its documents, its chats and its calendars. What happens in a workspace stays in it: the members of another one don't see it.

A company, a school or an association usually has one workspace for everybody.

## The address of your workspace

Each workspace has its own address, which you type in your browser. It looks like this:

`https://acme.example.com`

- `acme` is the short name of the workspace;
- `example.com` is the domain where BusyPeople is installed.

These are examples: yours has other names.

### Find your address

- **You have an invitation:** open its link, and look at the address bar of your browser. The part before the first `/` is your workspace's address.
- **You are already signed in on another device:** look at its address bar.
- **You have neither:** ask an administrator, or a colleague who uses BusyPeople.

> [!TIP]
> Add the address to your browser's favorites: you will need it every day.

## Instance, workspace, project: what contains what

Think of a building:

- the **instance** is the building: one installation of BusyPeople, on one domain;
- a **workspace** is a floor of it, with its own door: its address;
- **projects**, **documents**, **chats** and **calendars** are the rooms of that floor.

```mermaid
flowchart TD
  I["Instance<br/>example.com"] --> A["Workspace Acme<br/>acme.example.com"]
  I --> B["Workspace Choir<br/>choir.example.com"]
  A --> P[Projects]
  A --> D[Documents]
  A --> C[Chats]
  A --> K[Calendars]
```

Day to day, you only need to know your workspace. The instance matters to the people who install and maintain BusyPeople.

## If you belong to several workspaces

You can be a member of several workspaces of the same instance, for example your company's and your choir's.

| Shared by all of them            | Separate in each one                                  |
| -------------------------------- | ----------------------------------------------------- |
| Your email address and password  | The projects, documents, chats and calendars          |
| Your language and your time zone | Your name and your position, as the others see them   |
| Your second factors              | Your notifications, and the emails you get about them |

To go from one to another, open its address. To see the list of yours, open `admin.` followed by the domain, such as `https://admin.example.com`, and sign in with your password.

> [!NOTE]
> The sign-in page at that address says that you are signing in as an instance administrator. You can sign in there even if you aren't one: you then see **Your workspaces**. Instance administrators see their administration screens instead.

Workspaces on two different instances have nothing in common: you have an account on each, with its own password.

## Who does what

| Who                               | What they do                                                                                             |
| --------------------------------- | -------------------------------------------------------------------------------------------------------- |
| **Member**                        | Works in the workspace: tasks, pages, chats, calls, events                                               |
| **Project admin**                 | Manages one project: its settings and its members                                                        |
| **Workspace admin**               | Manages the workspace: adds and removes members, creates channels, chooses its settings                  |
| **Instance administrator**        | Manages the installation: creates workspaces, and decides what they can use                              |
| **External person**, or **guest** | Has no account. Someone invited them by email to one page, one call or one event, and they see only that |

The same person can be several of these: a workspace admin is also a member.

**Whom to ask?** To join a project, ask one of its admins. For anything about your access or a missing menu, ask a workspace admin.

You are one yourself? See [Look after a workspace](../../workspace/look-after-a-workspace/), or [Look after an instance](../../instance/look-after-an-instance/).

## Try it yourself

Find your way in your own workspace, in two minutes:

1. Open your workspace, and read its address in the address bar. Which part is its short name? Which part is the domain?
2. Replace the short name with `admin`, keep the domain, and open that address. With `acme.example.com`, you type `admin.example.com`.
3. Sign in with your password.

You see **Your workspaces**, with the one you came from in the list. Click it to go back.

## Go further

- **Your account belongs to the instance.** Changing your password, your language or your second factors in one workspace changes them in all the others of that instance.
- **Signing in is separate.** Each workspace has its own address and its own ways to sign in, so you sign in to each one.
- **Leaving one changes nothing in the others.** If an admin removes you from a workspace, your messages, tasks and events stay there, and your other workspaces aren't affected.
- **A workspace can be renamed.** Its address doesn't change with its name: only an instance administrator can change the address.

## When a workspace doesn't open normally

- **"This workspace is read-only."** You can read and export its content, but not change it.
- **"This workspace is locked."** Its content is not available for now. You can still export your data.

In both cases, ask the workspace's administrator.

## Where to go next

- [Activate your account](../activate-your-account/), if you have just been invited
- [Sign in](../sign-in/), if you already have a password
- [Find what's wrong](../../fix/find-the-problem/), when something doesn't work
