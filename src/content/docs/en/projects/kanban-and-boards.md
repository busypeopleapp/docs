---
title: See the work on a kanban
description: What a kanban is, how to move cards, and how to make your own board with its columns and filters.
sidebar: { order: 5 }
---

See at a glance what is waiting, what is under way and what is done.

## What is a kanban?

Picture a wall with three columns, "To do", "In progress" and "Done", and a sticky note for each task. When you start one, you move its note to the right. Anyone who walks past knows how the work is going. That is a **kanban**, a Japanese word that means "signboard".

In BusyPeople, each project has one:

- a **column** is a [status](../task-statuses/), a step of the work;
- a **card** is a task;
- the **order** of the cards in a column is the one your team chose: usually, the most important on top.

```mermaid
flowchart LR
    T["Todo<br/>Call the caterer<br/>Write the program"] --> P["In progress<br/>Print the posters"] --> D["Completed<br/>Book the hall"]
```

The kanban and the [list](../filter-tasks/) show **the same tasks**. Change one, and the other follows. Take the kanban to see the flow of the work, the list to look for something or change many tasks.

## Before you start

Any member of the workspace can look at the boards of a project that isn't private. To move cards or make a board, you must be a **member of the project**.

## Move a card

1. Open the project, then its **Kanban** tab.
2. Press on a card and drag it to another column. The columns where it can go light up; the others fade.
3. Drop it where you want it in the column. The status of the task has changed, for everyone.

Dropping a card in **Completed** completes the task. Taking it out reopens it. A column with a tick beside its name does the same: its status [completes the tasks](../task-statuses/#let-a-status-complete-the-task).

![The kanban of the project "Open day": columns Todo, In progress, To check and Ready, with a card for each task.](../../../../assets/screenshots/en/projects/kanban-light.webp)
![The kanban of the project "Open day": columns Todo, In progress, To check and Ready, with a card for each task.](../../../../assets/screenshots/en/projects/kanban-dark.webp)

**On a phone or a tablet**, dragging is off, because a swipe scrolls the board. Tap the card, and change its **Status**.

## Read a card, and open it

A card shows the name of the task, its first labels, its milestone and sprint, its number, its due date (in red when it's late), its progress if it has subtasks, and the picture of its assignee.

- **Click the card**: a panel opens on the side, where you can change everything without leaving the board.
- **Click its number**: the full page of the task opens, with its history.
- **Click its progress**, such as `2/5`: the subtasks appear, to tick or add some.

## Make your own board

What is a **board**? The same kanban, seen through your own glasses: you choose its columns and which tasks it shows. The first one, **General**, shows everything. You can make a board with only your tasks, or only the current sprint.

1. Next to the **Kanban** tab, click the arrow, **Choose a board**.
2. Click **Add a board**.
3. Give it a **Name**.
4. Choose what it shows. Each choice is optional:
    - **Columns**: tick the statuses you want, and drag them into order. None ticked shows them all;
    - **Assignees**: only the tasks of these people;
    - **Milestones**, **Labels**, **Sprints**, if the project uses them;
    - **Todo column**, on at first;
    - **Completed column**, off at first;
    - **Include archived**.
5. Click **Create board**. It opens under the **Kanban** tab.

You are the only one to have it in your list. An admin of the project can turn on **Shared**: every member of the project then has it.

> [!NOTE]
> A board is a view. Deleting it deletes no task. And the order of the cards is the same on every board: if you move a card up on yours, it moves up on everyone's.

## An example

The team "Open day" meets every Monday in front of the general kanban. They read it from right to left: what is done, what is under way, what comes next. Alice notices five cards in "In progress" for Karim alone, and takes two of them.

Zoé made herself a board, "Zoé, this sprint", with her name in **Assignees** and the current sprint in **Sprints**. When the sprint is closed, the board moves to the next one by itself.

## Try it yourself

1. In a project where you are a member, open the **Kanban** tab.
2. Click **Choose a board**, then **Add a board**. Name it "My tasks".
3. Under **Assignees**, choose yourself. Turn on **Completed column**.
4. Click **Create board**.

You see only your cards. Nobody else has this board in their list. To delete it: **Edit board**, then **Delete board**.

## Go further

- **Who can change a board:** its owner, that is, the person who made it. The project's admins can share it or stop sharing it. They can change or delete it only once it has no owner any more.
- **"Only for you" isn't "secret":** the members of the project can open your board if you send them its address.
- **Current sprint, or a given one:** the choice **Current sprint** follows the project from one sprint to the next. **Specific sprints** stay fixed.
- **Subtasks** have no card of their own: they are inside their task's. **Closed** tasks never show on a board.
- **A completed task shows only once:** in the column with a tick where it is, if there is one, in grey with a tick. Otherwise, in **Completed**.
- **Long columns:** 20 cards at first, then **Show more**.
- **Straight to the page:** <kbd>⌘</kbd> click or <kbd>Ctrl</kbd> click on a card opens the page of the task.
- **A small folder sign** on a column means that its status comes from the [project group](../project-groups/).
- **The side panel** can be made wider: drag its left edge.

## It doesn't work

| You see                                     | Why, and what to do                                                                                                                 |
| ------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| A column fades when you drag a card over it | The project doesn't allow that step from here. Go through another column, or ask an admin to [change the steps](../task-statuses/). |
| "Dragging is off on touch screens"          | Tap the card, and change its **Status**.                                                                                            |
| The card goes back where it was             | It wasn't saved: you were asked about its subtasks and closed the question, or the connection failed. Try again.                    |
| A task isn't on the board                   | The board filters it out, the task is archived or closed, or its column isn't shown. Look at **General**.                           |
| No **Shared** switch                        | Only admins of the project can share a board. Ask one of them.                                                                      |

## Where to go next

- [Choose the steps of the work](../task-statuses/)
- [Plan with sprints](../sprints/)
