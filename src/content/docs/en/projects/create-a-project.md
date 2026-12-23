---
title: Create a project and add its members
description: What a project is, how to create one, who can see it, and how to add people and choose who manages it.
sidebar: { order: 1 }
---

Gather in one place everything a piece of work needs: what there is to do, who does it, by when, and the documents that go with it.

## What is a project?

A project is a piece of work with a goal, a list of **tasks** and a **team**. Think of the binder you would open to organize a wedding or a move: the list of things to do, the dates, the papers, and the names of those who help.

| Make it…      | When                                                                      |
| ------------- | ------------------------------------------------------------------------- |
| **a project** | Several things have to be done, by one or more people, over days or weeks |
| **a task**    | One person can finish it and tick it                                      |
| **a page**    | It's something to read, not something to do                               |
| **a chat**    | You want to talk, with nothing to follow up                               |

## Before you start

Who can create a project:

- the **administrators of the workspace**, anywhere;
- the **admins of a [project group](../project-groups/)**, in their group.

If **Create project** isn't in your menu, you are neither. Ask an administrator of your workspace: they can create it, then make you its admin.

## Create the project

1. Click **Projects** in the icon bar, then **Create project** in the menu. The **New project** page opens.
2. Type a **Name**. Two projects of a workspace can't have the same one.
3. If the field is there, choose a **Project group**. The project then starts with the group's members, admins, labels and statuses. Leave **No group** if you don't need one.
4. Choose an **Icon** if you like: it helps to spot the project in the menu.
5. Turn on **Private** if only its members should see it.
6. Turn on **Milestones** or **Sprints** if you know that you need them. If in doubt, leave them off: you can turn them on at any time.
7. Under **Team**, look for people by name, and add them to **Admins** or to **Members**.
8. Click **Create**. The project opens.

### Private or not?

|                                  | Not private                         | Private                                       |
| -------------------------------- | ----------------------------------- | --------------------------------------------- |
| **Who can find and read it**     | Every member of the workspace       | Its members, and the workspace administrators |
| **Who can add and change tasks** | Its members, and the administrators | The same people                               |

"Not private" doesn't mean open to the internet: only members of your workspace can see the project.

### Admin or member?

| They can…                                       | Member | Admin |
| ----------------------------------------------- | :----: | :---: |
| Read the project                                |   ✓    |   ✓   |
| Create, change, complete and archive tasks      |   ✓    |   ✓   |
| Comment                                         |   ✓    |   ✓   |
| Create their own boards                         |   ✓    |   ✓   |
| Add and remove people                           |        |   ✓   |
| Change the name, the statuses, the labels       |        |   ✓   |
| Create milestones, close sprints, share a board |        |   ✓   |
| Archive the project                             |        |   ✓   |

The administrators of the workspace can do all this in every project, even if they aren't a member of it.

## Find your way in a project

At the top of the project, the tabs show the same work in different ways:

- **Overview**: the number of open tasks and members, the current sprint, the documents, and what happened in the last 24 hours;
- **Tasks**: the [list](../filter-tasks/), to sort and filter;
- **Calendar**: the project's calendar, if calendars are on in your workspace;
- **Kanban**: the [board](../kanban-and-boards/), in columns.

BusyPeople remembers the tab you opened last in each project, and takes you back to it.

## Add someone later

You must be an admin of the project.

1. Open the project, then its **Overview** tab.
2. Click the **Members** card.
3. In the **Add member to project** field, type a part of the person's name, then choose them. They are a member at once.

On the same page, you can also:

- **Make admin**, or **Revoke admin**, to change what someone can do;
- **Remove** someone from the project. The tasks and comments they wrote stay.

Only people who are already members of your workspace can be added.

## An example

Alice is an administrator of the workspace "Acme". She creates the project "Open day", which isn't private: colleagues who don't work on it can still see how it's going. She adds Zoé to **Admins**, so that they can both manage it, and Karim to **Members**, since he only has tasks to do. A week later, a colleague offers to help. Zoé adds them from the **Members** card.

## Try it yourself

If you can create projects:

1. Create a project named "Test", followed by your first name. Turn on **Private**, and add nobody: only you and the workspace administrators can see it.
2. Open its four tabs: **Overview**, **Tasks**, **Calendar**, **Kanban**.
3. Keep it for the exercises of the next pages. When you're done, [archive it](../archive-move-delete/).

If you can't, open a project you are in. Look at its tabs, then at the **Members** card: who are its admins?

## Go further

- **Name:** up to 128 characters. The description, set in **Edit project**, up to 1,024.
- **Change the project:** **Edit project**, at the top of the page, holds its name, description, icon, privacy, milestones and sprints. Only its admins see this button.
- **Its address** is made from its name when it's created. Renaming the project doesn't change the address. The **Slug** field of **Edit project** does, and links to the old address then stop working.
- **Favorites:** the star at the top of a project adds it to your favorites, which come first in your menu. You can have 5 for each project group, and 5 among the projects in no group. They are yours alone.
- **Your menu doesn't show everything:** for each group, it holds your favorites and the projects active lately. **All projects** has the full list, with a search and filters.
- **Pages to read first:** in **Edit project**, choose the documents that newcomers find on their Home.
- **A person who comes from the group** is marked "Member through the group" or "Admin through the group". You remove them in the group, not here.
- **When someone leaves the project,** the boards they kept for themselves are deleted. Those they shared stay, without an owner, and the project's admins can then change them.
- **Activity:** the **Activity this week** card opens all that happened, with a filter by type and by period. It's usually kept 60 days, unless the administrators of your instance chose otherwise.

## It doesn't work

| You see                                        | Why, and what to do                                                                                                                         |
| ---------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| Not the menu or the button named here          | The menu is folded, or the buttons are icons: see [If the menu or a button is hidden](../../start/tour/#if-the-menu-or-a-button-is-hidden). |
| No **Create project** in the menu              | You can't create projects, or your workspace is read-only. Ask an administrator of the workspace.                                           |
| "A project with this name already exists."     | Choose another name. The other project may be private or archived, so that you don't see it.                                                |
| "Your plan’s project limit is reached."        | Your workspace has as many projects as it may. An administrator of the instance can raise the limit.                                        |
| "A user cannot be both an admin and a member." | Remove the person from one of the two lists. An admin already has all the rights of a member.                                               |
| "This membership comes from the project group" | The person is in the project through its group. Remove them in the group: the message has a link to it.                                     |
| You can read the project, but not add a task   | You aren't a member of it, or it's archived. Ask one of its admins.                                                                         |

## Where to go next

- [Create a task](../create-a-task/)
- [See the work on a kanban](../kanban-and-boards/)
- [Keep projects together in a group](../project-groups/)
