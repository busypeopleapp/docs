---
title: Work in sprints
description: What a sprint is, how to turn sprints on, plan tasks, follow the current one and close it.
sidebar: { order: 9 }
---

Move forward in short stages: choose a little work, do it, look at the result, start again.

## What is a sprint?

A **sprint** is a **short period of fixed length**, often two weeks, for which a team chooses what it will do. It's like planning the meals of the week rather than of the whole year: you choose with what you know today, and adjust next week.

At the end, the sprint is **closed**. What is done stays in it; what isn't moves to the next one. Then you choose again.

**Do you need sprints?** Not to use projects. They help a team that has more to do than time, and wants to look at it together at regular intervals. For one event with a date, [milestones](../milestones/) are often enough.

## Before you start

- **To turn sprints on, and to close one**, you must be an admin of the project, or an administrator of the workspace.
- **To plan a task in a sprint**, being a member of the project is enough.

## Turn sprints on

1. Open the project, and click **Edit project**.
2. Under **Properties**, turn on **Sprints**.
3. Choose the **Sprint start day**: the day of the week every sprint starts on.
4. Choose the **Sprint length**, in days. 14 is two weeks.
5. Under **First sprint**, choose the date sprint 1 starts. It must fall on the day you chose above.
6. Click **Save**.

You don't create the sprints one by one: they are numbered, and follow each other. The **Current sprint** card appears in the **Overview** tab.

## Plan tasks in a sprint

- **When you create a task**, it goes to the **next** sprint, so as not to disturb the one under way. You can change that in the **Sprint** field.
- **On the page of a task**, change **Sprint**, on the side. **Pick a date…** finds the sprint of a day further ahead.
- **For several tasks**, tick them in the [list](../filter-tasks/), then choose the **Sprint**.

A task without a sprint is an idea for later. In the list, **Only tasks without a sprint** shows those to choose from.

## Follow the current sprint

In **Overview**, the **Current sprint** card shows two bars: the time gone by ("Day 6 of 14") and the tasks done ("5 of 12 tasks done"). If the first is well ahead of the second, there is too much in the sprint: talk about it together.

![The Current sprint card: Sprint 3, day 10 of 14, 3 of 9 tasks done.](../../../../assets/screenshots/en/projects/sprint-light.webp)
![The Current sprint card: Sprint 3, day 10 of 14, 3 of 9 tasks done.](../../../../assets/screenshots/en/projects/sprint-dark.webp)

**Show the tasks of this sprint** opens the list. For the kanban, make a [board](../kanban-and-boards/) with **Current sprint**: it will follow from one sprint to the next.

## Close the sprint

**A sprint doesn't close by itself**, even when its last day is over. The card then says "This sprint has ended. Close it to move on to the next one."

1. In **Overview**, on the **Current sprint** card, click **Close sprint**.
2. Read what will happen, then confirm.

The open tasks move to the next sprint, which becomes the current one. The completed and archived tasks stay in the closed sprint. It can't be opened again.

## An example

The team "Open day" works in sprints of 14 days, from Monday. For sprint 3, they choose twelve tasks. On the last Friday, nine are done. On Monday, Alice clicks **Close sprint**: the three others go to sprint 4. The team looks at them. One is no longer useful, and is closed. Two stay. They add eight more, so ten in all: twelve was too many.

## Try it yourself

In your "Test" project:

1. Turn on **Sprints**: start day Monday, length 7, first sprint on this week's Monday.
2. Create two tasks, "Read" and "Write", and choose sprint 1 for both.
3. Complete "Read".
4. In **Overview**, look at the card, then click **Close sprint** and confirm.

The card now shows sprint 2, with "Write" in it. "Read" stayed in sprint 1. You can turn **Sprints** off afterwards.

## Go further

- **Length:** from 1 to 365 days.
- **Changing the length or the first sprint** computes the dates of all the sprints again, past ones included. The tasks keep their sprint number. BusyPeople warns you: "Sprint dates will change".
- **Closing early or late** doesn't move the dates: they come from the settings.
- **A closed sprint** can't receive tasks any more.
- **Subtasks** follow the sprint of their task.
- **Closed tasks** count as done. So they stay in the sprint when it's closed.
- **Turning sprints off** hides them, and deletes nothing.

## It doesn't work

| You see                                                      | Why, and what to do                                                         |
| ------------------------------------------------------------ | --------------------------------------------------------------------------- |
| No **Close sprint** button                                   | Only admins of the project close a sprint.                                  |
| "The first sprint must start on a Monday."                   | The date doesn't fall on the **Sprint start day**. Change one or the other. |
| "The sprint was already closed, or sprints were turned off." | Another admin was faster. Look at the card: the next sprint is there.       |
| My new task isn't in the current sprint                      | New tasks go to the next one. Change its **Sprint**.                        |
| No sprint field on a subtask                                 | It follows its task: change the sprint there.                               |

## Where to go next

- [Make a board for the current sprint](../kanban-and-boards/)
- [Aim for a milestone](../milestones/)
