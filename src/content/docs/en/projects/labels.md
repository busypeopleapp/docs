---
title: Sort tasks with labels
description: What labels are, how to put them on tasks, create categories and values, and filter with them.
sidebar: { order: 7 }
---

Find in one click everything that is urgent, or everything about the food, wherever it is in the project.

## What is a label?

A **label** is a tag stuck on a task, like the colored stickers on the files of an office. In BusyPeople, it has two parts, written `category::value`:

- the **category** is the question: which priority? which subject?
- the **value** is the answer: high, or food.

So `priority::high` reads "the priority is high". This keeps labels in order: instead of thirty loose tags, you have a few questions, each with its answers.

### A label, a status or a milestone?

| It answers…              | Use             | Example           |
| ------------------------ | --------------- | ----------------- |
| How far is it?           | a **status**    | In progress       |
| What is it for, by when? | a **milestone** | Program published |
| What kind of task is it? | a **label**     | `subject::food`   |

## Before you start

- **To put a label on a task**, you must be a member of the project.
- **To create or change the labels**, you must be an admin of the project, or an administrator of the workspace.

A new project has no label, unless its [group](../project-groups/) brings some.

## Put a label on a task

1. Open the task.
2. On the side, under **Labels**, choose a value next to its category, or look for it by name.
3. It's saved at once.

A category takes **one value** or **several**, as its admin chose. With one value, choosing "low" takes the place of "high".

## Create the labels

1. Open the project, and click **Labels**, at the top.
2. Click **New category**.
3. Type its **Name**, the part before `::`, such as `priority`.
4. If you like, add a **Description** and a **Color**.
5. Leave **Several values** off if a task has only one answer, as for a priority. Turn it on if it can have more than one, as for subjects.
6. Click **Create**.
7. In the category, click **Add a value**, type a name such as `high`, choose a color, and click **Create**. Do it again for each value.

Names have no spaces: BusyPeople turns them into hyphens. Write `to-buy`, not "to buy".

To put the values in order, drag them. To change or delete a category or a value, use the buttons on its line. Before deleting, BusyPeople says how many tasks will lose it.

## Filter with labels

**With clicks.** In the **Tasks** tab, click **Label panel**. Each value is listed with its number of tasks: click one to keep only those. **Not set** keeps the tasks without a value in the category. A click on a label in the list does the same.

**With conditions.** In the label filter above the list, click **Add a filter**, then choose a **Category**, a **Condition** ("is", "is any of", "is none of", "is set", "is not set") and the **Values**.

A [board](../kanban-and-boards/) can keep a label filter for good.

## An example

For "Open day", Alice creates two categories. `subject` has the values `food`, `rooms` and `communication`, and accepts several: "Print the menus" is about both food and communication. `priority` has `high` and `low`, and accepts only one. On the morning of the meeting, she filters on `priority::high`. Five tasks are left out of forty: the meeting is about those.

## Try it yourself

In your "Test" project:

1. Click **Labels**, then create the category `mood`, with **Several values** off.
2. Add the values `easy` and `boring`.
3. Open a task and give it `boring`. Change your mind: choose `easy`. The first one is gone.
4. In the **Tasks** tab, open the **Label panel** and click `easy`.

Only this task is left. To undo it all, delete the category: the task stays, without its label.

## Go further

### Write a filter

**Edit as text**, in the label filter, lets you write what the clicks can't do:

| You write                                          | You keep the tasks…               |
| -------------------------------------------------- | --------------------------------- |
| `priority::high`                                   | whose priority is high            |
| `subject::[food, rooms]`                           | about food or rooms               |
| `priority::*`                                      | that have a priority, whichever   |
| `priority::!*`                                     | without a priority                |
| `subject::![food]`                                 | that have a subject, but not food |
| `priority::high and not subject::food`             | urgent, except those about food   |
| `(priority::high or priority::low) and subject::*` | with parentheses, to group        |

`and`, `or` and `not` are written in English in every language of the app. `not` is read first, then `and`, then `or`. A filter has up to 1,000 characters and 50 terms.

### The details

- **Names:** 1 to 16 letters, digits, `-`, `_` or `.`, starting with a letter or a digit. Accents are fine. A category name is used once in the project, and a value once in its category.
- **Short name:** 5 characters at most, shown where there is little room, such as on a card.
- **Priority of a category:** from 0, the highest, to 5. It decides which labels come first everywhere. It's 3 by default, and says nothing about the tasks themselves.
- **50 labels** at most on a task.
- **Subtasks** have their own labels. They don't take those of their task.
- **Renaming** a category or a value changes it on every task, and in the filters of the boards. Deleting it takes it off them.
- **From the group:** the categories of a [project group](../project-groups/) are used by all its projects, and changed in the group.
- **Pages have labels too,** separate from those of the tasks.

## It doesn't work

| You see                                                                     | Why, and what to do                                                                      |
| --------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| No **New category** button                                                  | You aren't an admin of the project, or it's archived.                                    |
| "This category is managed by the group…"                                    | Change it in the labels of the group. Its admins can do it.                              |
| "This name is already used."                                                | Another category of the project, or of its group, has this name. Capitals don't count.   |
| "Some tasks have several values of this category: leave one on each first." | You are turning **Several values** off. Click **See its tasks**, and correct them first. |
| "The filter stops too soon."                                                | The text ends in the middle: a value, or a parenthesis, is missing.                      |

## Where to go next

- [Filter the list of tasks](../filter-tasks/)
- [Plan with milestones](../milestones/)
