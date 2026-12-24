---
name: write-a-page
description: How to write a page of the documentation site and where it goes. Covers the sections of the menu, frontmatter, order, links, callouts, diagrams, images and tone. Use when adding or rewriting a page in src/content/docs, or changing the menu in astro.config.mjs.
---

# Write a page

## Where

| Folder        | For                                                  |
| ------------- | ---------------------------------------------------- |
| `start/`      | Understanding BusyPeople, first steps, glossary      |
| `projects/`   | Projects, tasks, boards, labels, milestones, sprints |
| `documents/`  | Pages, folders, sharing, reviews, versions, trash    |
| `chats/`      | Messages, channels, encryption, notifications        |
| `calls/`      | Calls, screen sharing, devices, external people      |
| `calendar/`   | Events, invitations, shared calendars, calendar apps |
| `overview/`   | Home, Inbox, notifications, reminders, Pulse         |
| `account/`    | Profile, look, security, sessions, AI apps, own data |
| `workspace/`  | For workspace admins: members, settings, sign-in     |
| `fix/`        | What to do when something goes wrong, by symptom     |
| `instance/`   | For instance admins: workspaces, accounts, settings  |
| `apps/`       | Installing and using each app                        |
| `cli/`        | `bp` in the terminal; `cli/reference/` is generated  |
| `server/`     | Deploying, configuring and operating an instance     |
| `developers/` | Bots, AI apps, API clients                           |

Look for a README first: if one covers the topic, synchronize it (see the `sync-readmes` skill) rather than copy it.

A new folder needs an entry in `sidebar` in `astro.config.mjs`, with its `translations` and `collapsed: true`: only the chapter of the page is open.

## How

```md
---
title: Invite a guest
description: One sentence, shown by search engines.
sidebar: { order: 3 }
---
```

- The title is the page's only level 1 heading; the text starts at `##`.
- One page answers one question, completely. Start with what the reader gets, then the steps, numbered. For the user help, follow the `write-user-help` skill.
- Short sentences, plain words, "you". Name buttons and menus exactly as the app shows them, in that language.
- Links between pages are relative and end with `/`: `../workspaces/`.
- Callouts are GitHub's: `> [!NOTE]`, `> [!TIP]`, `> [!WARNING]`. Diagrams are Mermaid blocks.
- Images go in `src/assets/`, with a text that describes them, and without real people's data.
- Screenshots come from an instance with invented data, in `src/assets/screenshots/<language>/<section>/`, as `<name>-light.webp` and `<name>-dark.webp`. Write both images one after the other, with the same text: the site shows the one of the reader's theme.
- Show an icon of the app with its drawing, not only its name: in a `.mdx` page, `import Bell from '@lucide/astro/icons/bell';`, then `<Bell />`. The app uses the same set, Lucide.
- Then translate it (see the `translate` skill), or leave it: the other languages show the English page with a notice.
