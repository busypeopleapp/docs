---
title: Choose the steps of the work
description: What a task status is, how to add your own, and how to decide which step can follow which.
sidebar: { order: 6 }
---

Make the columns of the kanban match the way your team really works.

## What is a status?

A **status** is a step between the start and the end of a task. A letter is written, then checked, then sent: three steps. On the [kanban](../kanban-and-boards/), each status is a column.

Two are always there, and can't be changed: **Todo**, at the start, and **Completed**, at the end. A new project also has two between them, "In progress" then "Done", named in the language of the person who creates it. You can rename them, delete them and add others.

A status can also **complete the tasks** you move to it. "Done" does in a new project: see [Let a status complete the task](#let-a-status-complete-the-task).

You also decide **which step can follow which**. For example, that nothing is sent before it was checked.

```mermaid
flowchart LR
    T([Todo]) --> W[Writing]
    W --> C[To check]
    C -->|to correct| W
    C --> S[Ready to send]
    S --> E([Completed])
```

> [!TIP]
> Start with few. "In progress" and "To check" are enough for most teams. A column that stays empty for a month isn't needed.

## Before you start

You must be an **admin of the project**, or an administrator of the workspace. If the project uses the statuses of its [group](../project-groups/), they are changed in the group, by the group's admins.

Open the project, click **Edit project**, and go down to **Task statuses**.

There are two ways to change them, with the same result. On a large screen with a mouse, you see a drawing, the **Graph view**. Turn off this switch to have a list instead: it's also what you see on a phone.

## Add a status, with the list

1. Turn off **Graph view**, if it's there.
2. Under the list, type a name in **New status name**, and choose a color.
3. Say where a task can come from:
    - **From todo**: a task can go there straight from **Todo**;
    - **Reachable from**: click the statuses that can come before it.
4. Click **Add status**.

A status must have at least one way in. If not, BusyPeople says so: "This status would be unreachable."

To change a status, edit its line, then click **Save**. Each line is saved on its own.

## With the drawing

The drawing goes from **Todo**, on the left, to **Archived/Closed**, on the right. These two are always there.

![The drawing of the statuses: Todo, In progress, To check, Ready, then Archived/Closed, linked by arrows.](../../../../assets/screenshots/en/projects/statuses-light.webp)
![The drawing of the statuses: Todo, In progress, To check, Ready, then Archived/Closed, linked by arrows.](../../../../assets/screenshots/en/projects/statuses-dark.webp)

- Drag **Drag to add status** into the drawing, to add one.
- Click a status to change its **Name** and **Color**, to turn on **Completes the task**, or to delete it.
- Drag from the edge of a status to another one: the arrow means "can be followed by".
- Click an arrow, then press <kbd>Delete</kbd>, to remove it.
- **Auto layout** tidies the drawing.

Then click **Save**, at the top: nothing is saved before that.

## Let a status complete the task

Your last step means that the work is over? Then nobody should have to click **Complete** as well. On the line of the status, or in the drawing, turn on **Completes the task**, and click **Save**.

- **A task that arrives** there is completed.
- **A task that leaves** it for another step is reopened.
- **The tasks already there** stay as they are. BusyPeople tells you how many are still open.

A tick beside the name of a status says that it completes the tasks. Several statuses can do it.

## Delete a status

Click the bin on its line. BusyPeople counts the tasks that use it. If there are any, or if another status comes after it, it can't be deleted: move those tasks to another status first, and change the other statuses.

## An example

For "Open day", Alice wants every text to be read by someone else before it's published. She renames "Done" to "To check" and turns off its **Completes the task**, since a text to check isn't finished. Then she adds "Ready", reachable from "To check" only. A card in "In progress" can no longer jump to "Ready": it goes through "To check". And since Zoé may find a mistake, Alice also lets "In progress" be reached from "To check".

## Try it yourself

In your "Test" project:

1. Open **Edit project**, and go to **Task statuses**.
2. Add "Waiting for an answer", reachable from "In progress".
3. Open the **Kanban** tab: there is a new column.
4. Drag a card from **Todo** towards it: the column fades, since you didn't allow it. Go through "In progress": now it works.

To undo it, take the card out, then delete the status.

## Go further

- **Todo and Completed are always possible**, whatever the arrows: a task can go back to **Todo**, be completed or be closed from any step.
- **In an older project,** "Done" may not complete the tasks: this setting came later, and is off for the statuses that already existed. Turn it on if you want it.
- **Subtasks:** a status completes the task alone. If some of its subtasks are still open, BusyPeople asks what to do with them.
- **Completing without moving** still works: click **Complete** from any step, and the task keeps its status.
- **Names:** up to 64 characters, each one only once in the project. Your statuses keep the name you typed, whatever the language of the person who reads them.
- **The arrows guide the app.** They decide what the kanban and the **Status** list offer. An integration or an AI app can still put a task in any status.
- **Columns** follow the steps, from **Todo** on. For another order, make a [board](../kanban-and-boards/).
- **In a project group:** the switch **Use the group’s statuses** chooses between the group's and the project's own. It takes an admin of both the project and the group, or an administrator of the workspace. BusyPeople shows what will change before you confirm: going to the group's statuses sends the open tasks that had a status back to **Todo**; going to its own keeps a copy, and changes no task.

## It doesn't work

| You see                                         | Why, and what to do                                                                                        |
| ----------------------------------------------- | ---------------------------------------------------------------------------------------------------------- |
| No **Edit project** button                      | You aren't an admin of the project.                                                                        |
| "This status would be unreachable."             | Turn on **From todo**, or choose a status that comes before.                                               |
| "This status is still in use…"                  | Move its tasks to another status, archived ones included, and remove it from **Reachable from** elsewhere. |
| You can read the statuses but not change them   | They come from the project group. The note above them has a link to it.                                    |
| "You have unsaved changes to the status graph." | Choose **Stay on page**, then click **Save**.                                                              |

## Where to go next

- [See the work on a kanban](../kanban-and-boards/)
- [Share statuses between projects](../project-groups/)
