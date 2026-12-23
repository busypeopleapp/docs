---
title: Find tasks, and change several at once
description: Sort and filter the task list of a project, choose its columns, and change many tasks in one go.
sidebar: { order: 4 }
---

A project soon has dozens of tasks. Show only those you need, such as yours for this week, and change them together.

## What is a filter?

A filter **hides what you aren't looking for**. It deletes nothing and changes nothing for the others: it's your view of the list. Remove it, and everything is back.

At first, the list already hides two kinds of tasks: the **completed** ones (closed ones too) and the **archived** ones.

## Filter the list

Open the project, then its **Tasks** tab.

**In the header of the columns**, a filter button opens the choices:

| Column       | You can keep…                                                                   |
| ------------ | ------------------------------------------------------------------------------- |
| **Name**     | the tasks whose name contains a word, or the task with a number, such as `#123` |
| **Assignee** | those of some people, only those assigned to someone, or to nobody              |
| **Status**   | those with some statuses, with any status, or with none                         |
| **Due**      | those due this week, this month or before a date, those with a date, or without |

**Above the list**:

- **Show subtasks** unfolds all the tasks;
- **Completed** and **Archived**: **Hidden**, **Shown** with the others, or **Only them**;
- **Subtasks**: all tasks, only those with subtasks, or without;
- **Milestones** and **Sprints**, if the project uses them;
- the **label filter**, if the project has [labels](../labels/).

Each filter shows above the list, with a small cross to remove it. Several filters add up: a task must pass them all.

![The list of tasks of "Open day", filtered to keep only those with the label subject::communication.](../../../../assets/screenshots/en/projects/tasks-light.webp)
![The list of tasks of "Open day", filtered to keep only those with the label subject::communication.](../../../../assets/screenshots/en/projects/tasks-dark.webp)

### On a phone

Tasks are cards. Tap **Filters**: everything is there, with **Sort by** and **Display**, to choose what each card shows.

## Sort, and choose the columns

- Click the name of a column, such as **Name** or **Due**, to sort by it. Click again for the other way round.
- **Show or hide columns**, at the left of the header, chooses what you see. **Created** is hidden at first.
- Drag a column by its header to move it.

## Change several tasks at once

You must be a member of the project.

1. Tick the box at the start of each task. The box in the header ticks all those shown.
2. In **For 3 selected tasks:**, above the list, choose what to change:
    - **Assignee**: give them to someone;
    - **Archived**: **Archive**, or **Un-archive**;
    - **Completed**: **Mark as completed**, **Close**, or **Reopen**;
    - **Milestone** and **Sprint**, if the project uses them.
3. The change is made at once, on all of them.

**Cancel** unticks everything and changes nothing. On a phone, the same choices are under **Actions**, at the bottom of the screen.

> [!WARNING]
> There is no confirmation, except for tasks with open subtasks. Look at the number of selected tasks before you choose.

## An example

Karim falls ill, and Zoé shares out his work. She filters **Assignee** on Karim, then **Due** on **Due this week**. Four tasks are left. She ticks the first two and gives them to Alice, then gives the others to herself. To check, she filters **Assignee** on Karim again: nothing is due this week.

## Try it yourself

This changes nothing:

1. Open a project, tab **Tasks**.
2. Set **Completed** to **Only them**: here is all that was done.
3. Set it back to **Hidden**, and filter **Assignee** on yourself.
4. Click the header **Due** to sort by date.

Your most urgent task is now at one end of the list. Keep the address of the page in your browser's bookmarks: it opens this very view.

## Go further

- **Share a view:** the filters and the sort are in the address of the page. Send it to a colleague, and they see the same list. For a view the whole team uses, make a [board](../kanban-and-boards/).
- **Subtasks:** when a filter is on, a task that doesn't match stays, marked "Doesn’t match", if one of its subtasks does. "2 other subtasks don’t match: show them" shows the rest.
- **Weeks** go from Monday to Sunday.
- **From the keyboard:** on a row, <kbd>→</kbd> unfolds a task and <kbd>←</kbd> folds it. <kbd>Shift</kbd> <kbd>→</kbd> unfolds them all.
- **Milestone and sprint:** subtasks don't have their own, so they are skipped: "(sub-tasks skipped)".
- **Subtasks still open:** if you complete tasks that have some, BusyPeople asks: "Only the selected tasks", or all of them.
- **In all your projects:** the list shows one project. For your own tasks everywhere, see **My tasks** on Home. To look for a task in the whole workspace, use the [search](../../start/find-anything/).

## It doesn't work

| You see                                                                   | Why, and what to do                                                                          |
| ------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- |
| "No tasks match the current filters."                                     | Remove the filters one by one, with their cross. Look at **Completed** and **Archived** too. |
| No boxes to tick, no "For selected tasks:"                                | You aren't a member of the project, or it's archived.                                        |
| **Milestone** or **Sprint** stays greyed out                              | You only ticked subtasks. Tick the task they belong to.                                      |
| "Failed to update the selected tasks. Some of them may not have changed." | Look at the list, which shows their real state, then try again on those left.                |

## Where to go next

- [See the work on a kanban, and keep your filters in a board](../kanban-and-boards/)
- [Sort tasks with labels](../labels/)
