---
# Written by `pnpm commands` from the help of bp: don’t edit it.
title: 'bp home'
description: 'What needs me, my tasks and my next events.'
editUrl: false
sidebar: { order: 4 }
---

What needs me, my tasks and my next events.

Shorter: `bp h`.

Without a subcommand, the dashboard: what needs you (as `bp home summary` counts it), your first open tasks, overdue first, and your events of the next 7 days.

| Command                                     | Does                                                     |
| ------------------------------------------- | -------------------------------------------------------- |
| [`bp home summary`](#bp-home-summary)       | Count what needs me                                      |
| [`bp home pulse`](#bp-home-pulse)           | My week in figures, and my most active projects          |
| [`bp home team`](#bp-home-team)             | Who I work with: my groups, my projects and their people |
| [`bp home read-first`](#bp-home-read-first) | List the pages I read first                              |

## bp home summary

Count what needs me.

```sh
bp home summary [options]
```

## bp home pulse

My week in figures, and my most active projects.

```sh
bp home pulse [options]
```

Open tasks and tasks done this week in your projects, pages in review, your events this week, and your 10 most recently active projects with their current sprint. The week starts on Monday.

## bp home team

Who I work with: my groups, my projects and their people.

```sh
bp home team [options]
```

Your groups and projects with their member counts, then up to 20 people you share the most of them with.

## bp home read-first

List the pages I read first.

Shorter: `bp home rf`.

```sh
bp home read-first [options]
```

The workspace’s pages to read first, then those of your groups, then those of your projects, each list in its order; a page once, at most 100. In interactive mode, Enter opens the selected page, q goes back to the list.
