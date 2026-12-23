---
title: Share a page or a folder
description: Choose who can view, comment, edit or manage a page or a folder, and understand what comes from the folder.
sidebar: { order: 3 }
---

Decide who can read a page, and who can change it.

## What is an access?

An **access** is a right given to someone on a page or a folder, like a key to a room. There are four, each including the ones before it:

| Access          | What it allows                                                                 |
| --------------- | ------------------------------------------------------------------------------ |
| **Can view**    | Read, export, follow, copy the link                                            |
| **Can comment** | Also [comment](../comment-on-a-page/), and approve or ask for changes          |
| **Can edit**    | Also change the text, the name, the status and the labels, and add to a folder |
| **Can manage**  | Also move, move to the trash, link to a project, and choose who has access     |

## Where the access comes from

**From the folder.** A page takes the access of the folder it's in, and this folder takes the access of the one above. Share a folder once, and all its pages follow.

**From the page itself.** You can add people on one page: they come on top of those of the folder.

**Two kinds of people can always manage a page**: its **owners**, the first being the person who created it, and the administrators of the workspace.

```mermaid
flowchart LR
    F["Folder Communication<br/>Everyone can edit"] --> P["Program of the day<br/>Everyone can edit"]
    F --> B["Budget, restricted<br/>Only Alice and Karim"]
```

## Before you start

You must have **Can manage** on the page or the folder. If not, the same window shows you who has access, without letting you change it.

## Share

1. Open the **⋯** menu of the page or folder, and choose **Share**.
2. Under **Give access to**, choose what they will be able to do: **Can view**, for example.
3. Type a name, and click it in the list. You can choose:
    - a **member**;
    - a **group** of members;
    - the **members** or the **admins** of a project;
    - the **participants** of a chat;
    - **Everyone in the workspace**, or the **Workspace admins**.
4. Click **Save access**. Nothing changes before that.

Then send them the link: **Copy link**, in the same **⋯** menu. The link alone opens nothing: only people with access can use it. BusyPeople doesn't tell them that you shared the page.

![The window "Access to Program of the day": the people with access, a search to add others, what is inherited from the folder, and the owners.](../../../../assets/screenshots/en/documents/share-light.webp)
![The window "Access to Program of the day": the people with access, a search to add others, what is inherited from the folder, and the owners.](../../../../assets/screenshots/en/documents/share-dark.webp)

To change someone's access, choose another one on their line. To remove it, click the cross. Click **Save access** again.

## Keep a page to a few people

1. In the **Share** window, turn on **Restricted**.
2. Add the people who must keep an access.
3. Click **Save access**.

What comes from the folder no longer counts: only the people listed have access, with the owners and the administrators of the workspace. A small padlock marks the page in the tree.

## Change the owners

At the bottom of the window, **Add an owner…** adds one, and the cross removes one, at once. A page always keeps at least one owner. Add someone before you leave a team, so that the page isn't left without anyone to look after it.

## An example

Alice shares the folder "Communication" with **Everyone in the workspace**, **Can edit**. Zoé and Karim can now write in all its pages. She then adds the page "Budget" to it, but turns on **Restricted** and adds only Karim, **Can view**. Zoé no longer sees "Budget" in the tree.

## Try it yourself

1. Create the page "Test", at the top level of **Documents**.
2. Open **Share**. Under **People with access**, you see **Everyone in the workspace**, **Can view**.
3. Remove this line, and click **Save access**.

The page is now yours alone, with the administrators of the workspace. To tidy up, move it to the trash.

## Go further

- **At first**, everyone in the workspace can view what is created at the top level. In a folder, a page takes the folder's access.
- **The highest one wins:** someone who can view through the folder and edit through a group can edit.
- **A project's folder** always has its own access: the members of the project can edit, its admins can manage. You can add people, not remove these.
- **Link to a project:** it lets the project's members view the page. The line is marked **Project link**, and goes with the link.
- **A group, a project or a chat** keeps its access up to date: someone who joins gets it, someone who leaves loses it.
- **Limit:** 100 lines on one page or folder. Beyond that, use a group.
- **For people without an account**, see [Invite someone external](../invite-someone-external/).

## It doesn't work

| You see                                                    | Why, and what to do                                                                     |
| ---------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| "This page doesn't exist, or you don't have access to it." | The page was deleted, or isn't shared with you. Ask the person who gave you the link.   |
| Someone still sees the page after you removed them         | They have access another way: the folder, a group, a project. Look under **Inherited**. |
| You can't change anything in the window                    | You don't have **Can manage**. **Your access**, at the top, says what you have.         |
| **Restricted** can't be changed                            | It's a project's folder: it always has its own access.                                  |

## Where to go next

- [Invite someone external to a page](../invite-someone-external/)
- [Comment on a page](../comment-on-a-page/)
