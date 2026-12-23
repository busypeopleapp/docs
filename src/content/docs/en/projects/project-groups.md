---
title: Keep projects together in a group
description: What a project group is, how to create one, and what its projects share, from members to labels and statuses.
sidebar: { order: 10 }
---

Add someone to ten projects at once, and give them all the same labels and the same steps.

## What is a project group?

A **project group** is a drawer with several projects in it: those of a team, of a client or of a theme. But it does more than tidy up. What you set on the drawer applies to every project inside:

- its **members** are members of each project;
- its **admins** are admins of each project;
- its **labels** can be used in each project;
- its **task statuses** are those of each project, unless the project prefers its own.

> [!NOTE]
> A project group holds **projects**. A **group** of the workspace gathers **people**, to give them access to documents. A **group chat** is a conversation. They are three different things.

## Before you start

- **To create a group**, you must be an administrator of the workspace.
- **To manage it**, you must be one of its admins, or an administrator of the workspace. Its admins can also create projects in it.

## Create a group

1. Click **Projects** in the icon bar, then **Project groups** in the menu.
2. Click **Create project group**.
3. Type a **Name**, and if you like a **Description** and an **Icon**.
4. Turn on **Private** if only its members and the workspace administrators should see the group.
5. Click **Create**. You are its first admin.

## Fill it

On the page of the group, the buttons at the top open:

- **New project in this group**, to create one. For a project that exists, see [Move a project](../archive-move-delete/);
- **Members**: add someone with **Add member to group**. They join all its projects at once;
- **Labels**: they work as in [a project](../labels/);
- **Task statuses**: they work as in [a project](../task-statuses/);
- **Edit group**: its name, description, icon and privacy.

## The person comes from the group, or from the project?

Someone can be in a project in two ways:

| They were added…   | They are in…               | To remove them               |
| ------------------ | -------------------------- | ---------------------------- |
| to the **group**   | every project of the group | Remove them from the group   |
| to the **project** | this project only          | Remove them from the project |

If both are true, removing them from one leaves them the other. The list of members of a project says where each one comes from: "Member through the group".

## An example

Acme organizes three events a year. Alice creates the group "Events", with Zoé as an admin and Karim as a member. She adds the label `subject`, and the statuses "In progress" and "To check". When Zoé creates the project "Open day" in the group, everything is there: the team, the labels, the steps. A trainee arrives for the summer: Zoé adds them to the group, and they see the three projects.

## Try it yourself

If you are an administrator of the workspace:

1. Create the group "Test group", with **Private** on. Add nobody.
2. Click **New project in this group**, name it "Test 2", and create it.
3. Open its **Members**: you are marked "Admin through the group".

To undo it, delete the project, then the group.

If you aren't, click **Project groups** in the menu, and open one: which projects does it hold?

## Go further

- **One group at most** for a project, and no group inside a group.
- **A group doesn't hide its projects.** A project that isn't private stays visible to the whole workspace, even in a private group. In that case, the others see the name of the group, but can't open it.
- **Statuses:** a project created in the group uses the group's. The switch **Use the group’s statuses**, in the settings of a project, changes that. See [Choose the steps of the work](../task-statuses/).
- **Label names** are unique across the group and its projects, so that `category::value` always means the same thing.
- **In the menu,** each group is a section, with your favorites and its projects active lately. **More in this group** opens the rest.
- **Deleting a group,** in **Edit group**, deletes none of its projects. They stay, in no group, with a copy of the labels they use, and of the statuses if they used them. But those who were members only through the group lose access.

## It doesn't work

| You see                                          | Why, and what to do                                                                                                                         |
| ------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------- |
| Not the menu or the button named here            | The menu is folded, or the buttons are icons: see [If the menu or a button is hidden](../../start/tour/#if-the-menu-or-a-button-is-hidden). |
| No **Create project group** button               | You aren't an administrator of the workspace.                                                                                               |
| "This admin right comes from the project group"  | Change it in the members of the group: the message has a link to them.                                                                      |
| A project of the group isn't in the list         | It's private and you aren't a member of it, or it's archived: choose **Archived projects**.                                                 |
| "A project group with this name already exists." | Choose another name. The other group may be private, so that you don't see it.                                                              |

## Where to go next

- [Move a project into a group](../archive-move-delete/)
- [Create a project](../create-a-project/)
