---
title: Archive, move or delete a project
description: Put a finished project away, change its group, or delete it for good, and what each one does.
sidebar: { order: 11 }
---

A project is over, or in the wrong place? Choose the right way to put it away, and know what can be undone.

## Archive or delete?

**Archiving** puts the project in the attic: it leaves the list, nobody can change it, but everyone who could read it still can. **Deleting** throws it away.

|                        | Archive                 | Delete                                               |
| ---------------------- | ----------------------- | ---------------------------------------------------- |
| **What becomes of it** | It can still be read    | It's erased; the pages of its folder go to the trash |
| **Can you undo it?**   | Yes, at any time        | **No**                                               |
| **Who can do it**      | The project's admins    | The administrators of the workspace                  |
| **When**               | The project is finished | It was created by mistake, or as a test              |

If in doubt, archive.

## Archive a project

You must be an admin of the project, or an administrator of the workspace.

1. Open the project, and click **Edit project**.
2. Go down to **Archive**, and click **Archive project**.
3. Confirm.

Its tasks, boards, milestones, sprints, settings and documents become read-only, for everyone. A banner says so on each of its pages. It leaves everyone's favorites.

**To find it again:** **Projects**, then **All projects**, and choose **Archived projects**. **To bring it back:** open it, click **Edit project**, then **Unarchive project**. Everything can be changed again.

## Move a project to another group

Moving changes who can work in the project, since a [project group](../project-groups/) brings its members with it.

You must be an administrator of the workspace, or an admin of the project, of the group it leaves and of the group it joins.

1. Open the project, and click **Edit project**.
2. Go down to **Project group**. In **Move to…**, choose a group, or **Out of its group**.
3. Click **Move…**. Nothing is moved yet: BusyPeople shows what will change.
4. Read who joins the project, who leaves it, and what becomes of the labels and statuses.
5. Click **Move the project**, or **Take it out**.

What you should know before you confirm:

- **People:** those added to the project itself stay. Those who came from the old group leave, and those of the new one arrive. The private boards of those who leave are deleted.
- **Labels:** the ones the tasks use follow. They are matched to those of the new group with the same name, or copied into the project.
- **Statuses:** when it joins a group, the project takes the group's. Open tasks that had a status go back to **Todo**. When it leaves for no group, it keeps a copy, and no task changes.

## Delete a project

You must be an administrator of the workspace.

> [!WARNING]
> The tasks, boards, milestones, sprints and labels go for good, for everyone. Nobody can bring them back.

1. Open the project, and click **Edit project**.
2. Go down to **Delete**, and click **Delete project**.
3. Type the name of the project to confirm, then click **Delete the project**.

The pages of the project's folder go to the **Trash** of the documents, where they can still be restored for a while. If you want to keep some, it's safer to move them to another folder first.

## An example

The open day is over. Alice archives the project: next year, the team will look at who the caterer was, and how many posters were printed. The project "Test", where everyone practiced, is worth nothing to anyone: she deletes it. As for "Summer party", created outside any group, she moves it into "Events". The preview says that Karim joins it, through the group: that's what she wanted.

## Try it yourself

With your "Test" project:

1. Open **Edit project**, and click **Archive project**.
2. Open one of its tasks: nothing can be changed.
3. Find the project under **All projects**, **Archived projects**.
4. Click **Edit project**, then **Unarchive project**.

Everything is as before. If you have finished the exercises, archive it again: it no longer takes any room in your menu.

## Go further

- **An archived project still counts** in the number of projects your workspace may have. Only deleting frees a place.
- **Favorites don't come back** when a project is unarchived.
- **The search** still finds the tasks of an archived project, after the others.
- **An archived project can't be moved.** Unarchive it first.
- **Moving a project you could only manage through its old group** can make you lose access to it. The preview says so: "You will no longer be a member of this project."
- **In the menu,** the administrators of the workspace find the latest archived projects under **Archived**, folded. The others use **All projects**.

## It doesn't work

| You see                                          | Why, and what to do                                                                                                            |
| ------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------ |
| No **Delete** in the settings                    | Only administrators of the workspace can delete a project. Ask one, or archive it.                                             |
| "There is no group you can move it into…"        | You must also be an admin of the other group. Ask an administrator of the workspace.                                           |
| "Unarchive the project to move it."              | Unarchive it, move it, then archive it again.                                                                                  |
| "The project’s labels conflict with the group’s" | Both have labels that look alike but differ. The message says which, and what to do. Correct them, then click **Check again**. |

## Where to go next

- [Keep projects together in a group](../project-groups/)
- [Create a project](../create-a-project/)
