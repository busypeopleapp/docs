---
title: Follow a task to its end
description: Change who does it and when, comment, complete or close it, and read its history.
sidebar: { order: 3 }
---

See where a task is, say what you did, and finish it properly, so that nobody has to ask "how is it going?".

## The page of a task

Open a task from the list, from Home or from the search. Its page holds:

- its **name**, its number and who created it. Click the name to change it;
- its **Description**, **Subtasks** and **Comments**;
- its **History**, folded at first;
- on the side, its properties: **Status**, **Assignee**, **Due date**, **Milestone**, **Sprint** and **Labels**.

![The page of the task "Print the posters": description, subtasks and comments, with its properties on the side.](../../../../assets/screenshots/en/projects/task-light.webp)
![The page of the task "Print the posters": description, subtasks and comments, with its properties on the side.](../../../../assets/screenshots/en/projects/task-dark.webp)

Each property is saved as soon as you change it. There is no button to click.

## Before you start

To change a task or comment on it, you must be a **member of the project** or an administrator of the workspace. If the project isn't private, the other members of the workspace can read it.

## Say who does it, and when

- **Assignee**: look for a member of the project, and choose them. They take the place of the person before. The new person is notified, unless it's you. The small cross leaves the task with nobody.
- **Due date**: choose the last day. The task is late once that day is over. It then shows in red on the board, with how late it is in the list, and among **What needs you** on the Home of its assignee.

## Say how far it is

A **status** says where the task is, from **Todo** to **Completed**. Between the two, each project has its own steps, such as "In progress". To change it, choose another one under **Status**.

Some steps finish the task by themselves, such as "Done" in a new project: a task you move there is completed, and moving it back reopens it. They have a tick beside their name.

The list only offers the steps allowed from where the task is: an admin of the project [chose them](../task-statuses/).

## Finish it: complete, close or archive?

| Button       | It means                             | Example                            | What happens                                        |
| ------------ | ------------------------------------ | ---------------------------------- | --------------------------------------------------- |
| **Complete** | It's done                            | The posters are printed            | It counts as done, and leaves the open tasks        |
| **Close**    | It's over, but it wasn't carried out | The posters are no longer needed   | It also counts as finished, but is marked "Closed"  |
| **Archive**  | Put it away                          | An old task that clutters the list | It leaves the list and the board, with its subtasks |

None of them deletes the task. **Reopen** brings back a completed or closed task, with the status it had, even if that status completes tasks. **Unarchive** brings back an archived one.

If some subtasks are still open, BusyPeople asks what to do: only the task, or the task with all its subtasks. And when you tick the last subtask, it offers to complete the task too.

## Comment

1. Under **Comments**, write in **Add a comment…**.
2. Click **Comment**.

Under a comment, **Reply** keeps the answers together, and an emoji is enough to say "seen". You can change or delete your own comments. The project's admins can delete anyone's.

When you change the status, complete or archive a task, the comment box says **Say why…**: what you write is attached to that change. It's a good place for "Closed: the printer does it for us". The small cross separates the comment from the change.

### Who is told?

- the **assignee** of the task;
- the person who **created** it;
- those who already wrote in the same **thread**, that is, a comment and its replies.

They find it in their **Inbox**. Typing `@` and a name in a comment notifies nobody: mentions work in chats. To reach someone else, use **Discuss**.

A new **assignee** is notified too, when someone else gives them the task. If you give several tasks at once, they get a single notification. Changing the date or the status sends none.

### Comment, or Discuss?

**Comments** stay on the task and say what matters to it: a decision, a question, a result. **Discuss**, at the top of the page, opens a chat about the task, for a quick conversation. It's there if chats are on in your workspace.

## See what happened

Next to **History**, click **Show the history**. Each line says who did what, and when: "moved this task from Todo to In progress". If a comment goes with the change, it's shown under it.

## An example

Karim starts on "Print the posters" and moves it to "In progress". The printer asks which paper to use: Karim comments "Matt or glossy?". Zoé, who created the task, finds the question in her Inbox and replies "Matt". On Friday, Karim has the posters. He clicks **Complete**, and writes under **Say why…**: "50 copies, in the cupboard by the entrance."

## Try it yourself

With the task "Prepare tea" of the [page before](../create-a-task/), or any task of your own:

1. Change its **Status** to another step.
2. Click **Complete**. If a subtask is open, complete them all.
3. In the comment box, write why, and click **Comment**.
4. Click **Show the history**.

You see your changes there, with your comment under the last one. Click **Reopen** to undo it.

## Go further

- **From the keyboard:** on the page of a task, open the search (<kbd>⌘</kbd> <kbd>K</kbd> or <kbd>Ctrl</kbd> <kbd>K</kbd>) and type `>`. You can change the status, assign the task to yourself, set the date to today, tomorrow or in a week, add a label, complete, close, archive, comment, or copy the link.
- **A link that lasts:** **Copy the link**, in that same menu, gives a short address made from the number. It still works after the project is renamed.
- **Archiving and subtasks:** unarchiving a task brings back the subtasks archived with it, not those archived on their own before.
- **Closed tasks** count as done in the progress of a sprint or of a task, but never show on a board.
- **From a page:** a line of a checklist, in a document, can be linked to a task. The page of the task then says **From the page**, with a link.
- **AI apps:** a task created or changed by an AI app that someone connected says so.
- **History** is usually kept 60 days, unless the administrators of your instance chose otherwise. Comments stay.

## It doesn't work

| You see                                                            | Why, and what to do                                                                            |
| ------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------- |
| You can read the task, but change nothing                          | You aren't a member of the project. Ask one of its admins to add you.                          |
| The status you want isn't offered                                  | The project doesn't allow that step from here. Go through the step before, or ask an admin.    |
| "This task is archived."                                           | Click **Unarchive** to bring it back.                                                          |
| "This project is archived: its comments can be read, not written." | The whole project was put away. One of its admins can [unarchive it](../archive-move-delete/). |
| "A sub-task follows its parent task: change them there."           | Open the task it belongs to, and change the milestone or the sprint there.                     |

## Where to go next

- [Find tasks, and change several at once](../filter-tasks/)
- [See the work on a kanban](../kanban-and-boards/)
