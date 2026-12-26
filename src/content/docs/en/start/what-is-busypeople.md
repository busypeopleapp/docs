---
title: What is BusyPeople?
description: What BusyPeople is, what you can do with it, and what you need to start, explained from scratch.
sidebar: { order: 1 }
---

BusyPeople is a place on the web where a team works together. Its projects, documents, conversations, calls and calendar are all in the same app, instead of one tool for each.

You open it in your browser, like any website. There is nothing to install.

> [!TIP]
> Did you just receive an invitation? Go straight to [Activate your account](../activate-your-account/), and come back here later.

## What you can do with it

| You want to                                     | You use       | What it is                                                                     |
| ----------------------------------------------- | ------------- | ------------------------------------------------------------------------------ |
| Know who does what, and for when                | **Projects**  | Lists and boards of tasks, each with a person in charge and a due date         |
| Write something down and keep it findable       | **Documents** | Pages your team writes together, sorted in folders: notes, procedures, reports |
| Ask a question, share news                      | **Chats**     | Written conversations, with one person, a few people or everyone               |
| Talk out loud, see each other, show your screen | **Calls**     | Audio and video calls, started from a chat or from an event                    |
| Plan a meeting, see when people are free        | **Calendar**  | Your events, your invitations and the calendars your team shares               |
| See what waits for you today                    | **Home**      | Your day on one page: your agenda, your tasks, what you haven't read           |

These parts know each other. You can discuss a task in a chat of its own, link a page to a project, or add a call to a meeting, without copying anything from one tool to another.

## An example

Alice, Karim and Zoé organize an open day.

1. Alice creates a **project** called "Open day". She adds Karim and Zoé to it.
2. Together they list the **tasks**: book the room, print the posters, invite the neighbors. Each task gets a person and a date.
3. Zoé writes the program in a **page**. Karim comments on a paragraph, and Zoé corrects it.
4. A question comes up about the posters. Karim asks it in a **chat**, and Alice answers from her phone.
5. On Thursday they meet in a **call**, from the event Alice put in the **calendar**.
6. Every morning, each of them opens **Home** and sees what is left to do.

## The words to know

You will meet these words everywhere in the app and on this site.

- **Workspace**: your team's own space, with its members and everything they do there. It is the first thing you enter. See [Workspaces and addresses](../workspaces/).
- **Member**: someone who has an account and belongs to the workspace.
- **Project**: a piece of work with its own tasks and its own members.
- **Task**: one thing to do, usually given to one person.
- **Page**: a text document, that you write and read in the app.
- **Channel**: a conversation around a topic, open to many people.
- **Administrator**, or **admin**: someone who manages the workspace, for example who invites people. When you are stuck, it's often the person to ask.

Every other word of the app, from kanban to sprint, is explained in the [glossary](../glossary/).

## What you need to start

- **An invitation.** An administrator adds you to the workspace with your email address. You then choose your password.
- **A browser**, on a computer, a tablet or a phone.
- **The address of your workspace**, such as `acme.example.com`. It's in your invitation.

BusyPeople is available in English and in French: each person chooses their language.

## Questions people ask

### Is there an app for my phone or my computer?

For your computer, yes: the [desktop app](../../apps/desktop/) for macOS, Windows and Linux is in beta. People who work in a terminal also have [`bp`](../../cli/what-is-bp/), the command line app.

For your phone or tablet, not yet: those apps are in preparation. Until then, BusyPeople works in their browser. See [the apps](../../apps/overview/).

### Who can see what I write?

It depends on where you write it:

- Direct messages and groups are **end-to-end encrypted**: only the people in the conversation can read them. Even the server that carries them can't.
- What you write in a public channel can be read by every member of the workspace.
- Pages and private projects are seen by the people who were given access to them.

### Where is my data?

On the server of whoever runs BusyPeople for you: your company, your association or a provider. BusyPeople is **open source**: its code is public, and anyone can install it on their own server. To know where your data is, ask your administrator.

### Does my workspace have everything described on this site?

Maybe not. Administrators can turn some features off, such as calendars or private chats. If you don't see a menu described here, ask yours.

## Go further

- **License.** The code is under the MIT License: you can use it, host it, change it and contribute to it, on [GitHub](https://github.com/busypeopleapp).
- **Third-party licenses.** BusyPeople is made with open source packages: pieces of software written by others, each under its own license. To see them, click **Settings**, then **Licenses**, in the web app or the desktop app. The page lists the packages of the app you use and of your server, with their version and their license. Search for a package or a license, filter by license, or click a package to read the full text. In a terminal, [`bp licences`](../../cli/reference/licences/) lists those of `bp` and of your server.
- **Calls.** They are encrypted between your device and the server, not end to end as private messages are.
- **Bots and AI apps.** Services can work in a workspace through a bot, and an AI app can act for you if you allow it. See [Extend BusyPeople](../../developers/overview/).

## Where to go next

1. [Understand workspaces and addresses](../workspaces/)
2. [Activate your account](../activate-your-account/) from your invitation
3. [Take a tour of the screen](../tour/)

Do you want to install BusyPeople for your own team? Start with [how the server works](../../server/overview/).
