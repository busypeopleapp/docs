---
# Written by `pnpm commands` from the help of bp: don’t edit it.
title: 'bp docs'
description: 'Read and write the pages.'
editUrl: false
sidebar: { order: 9 }
---

Read and write the pages.

Shorter: `bp d`.

A page is named by its id, or by its path from the root: the names of its folders then its own, separated by /, case ignored (Specs/roadmap). A folder is named the same way; / is the root. `bp d ls` lists them. Without a subcommand in the interactive mode, the explorer of `bp d ls`, from the root: Enter opens a folder or a page, ctrl+o previews a page, Backspace goes up.

| Command                                                                   | Does                                                                        |
| ------------------------------------------------------------------------- | --------------------------------------------------------------------------- |
| [`bp docs list`](#bp-docs-list)                                           | List the folders and pages of a folder                                      |
| [`bp docs show`](#bp-docs-show)                                           | Show a page                                                                 |
| [`bp docs create`](#bp-docs-create)                                       | Create a page                                                               |
| [`bp docs import`](#bp-docs-import)                                       | Import Markdown or HTML files as pages                                      |
| [`bp docs export`](#bp-docs-export)                                       | Export a page to Markdown, HTML, PDF or Word                                |
| [`bp docs edit`](#bp-docs-edit)                                           | Change the text of a page                                                   |
| [`bp docs rename`](#bp-docs-rename)                                       | Rename a page                                                               |
| [`bp docs move`](#bp-docs-move)                                           | Move a page to another folder, or link it into one more                     |
| [`bp docs trash`](#bp-docs-trash)                                         | Put pages in the trash                                                      |
| [`bp docs trash list`](#bp-docs-trash-list)                               | List the pages and folders in the trash                                     |
| [`bp docs trash empty`](#bp-docs-trash-empty)                             | Delete every page and folder of the trash for good                          |
| [`bp docs restore`](#bp-docs-restore)                                     | Take pages out of the trash                                                 |
| [`bp docs purge`](#bp-docs-purge)                                         | Delete pages of the trash for good                                          |
| [`bp docs search`](#bp-docs-search)                                       | Search the pages by words of their names and text                           |
| [`bp docs recent`](#bp-docs-recent)                                       | List the pages I opened last                                                |
| [`bp docs favorites`](#bp-docs-favorites)                                 | List my favorite pages                                                      |
| [`bp docs shared`](#bp-docs-shared)                                       | List the pages and folders shared with me                                   |
| [`bp docs favorite`](#bp-docs-favorite)                                   | Add pages to my favorites                                                   |
| [`bp docs unfavorite`](#bp-docs-unfavorite)                               | Take pages out of my favorites                                              |
| [`bp docs follow`](#bp-docs-follow)                                       | Follow the changes of pages: I get notified of them                         |
| [`bp docs unfollow`](#bp-docs-unfollow)                                   | Stop following the changes of pages                                         |
| [`bp docs templates`](#bp-docs-templates)                                 | List the templates                                                          |
| [`bp docs templates list`](#bp-docs-templates-list)                       | List the templates, the pages `bp d create` `--template` starts from        |
| [`bp docs template`](#bp-docs-template)                                   | Make a page a template, or a page again                                     |
| [`bp docs versions`](#bp-docs-versions)                                   | Read the versions of a page, and restore one                                |
| [`bp docs versions list`](#bp-docs-versions-list)                         | List the versions of a page, the latest first                               |
| [`bp docs versions show`](#bp-docs-versions-show)                         | Show a version of a page                                                    |
| [`bp docs versions diff`](#bp-docs-versions-diff)                         | Show what a version changed, block by block                                 |
| [`bp docs versions restore`](#bp-docs-versions-restore)                   | Restore a version of a page: saved again as its latest version              |
| [`bp docs history`](#bp-docs-history)                                     | Show the history of a block of a page, the latest first                     |
| [`bp docs backlinks`](#bp-docs-backlinks)                                 | List the pages that link to a page                                          |
| [`bp docs comments`](#bp-docs-comments)                                   | Read and write the comments of a page                                       |
| [`bp docs comments list`](#bp-docs-comments-list)                         | List the comment threads of a page, oldest first                            |
| [`bp docs comments add`](#bp-docs-comments-add)                           | Comment on a page, in a new thread                                          |
| [`bp docs comments reply`](#bp-docs-comments-reply)                       | Reply in the thread of a comment                                            |
| [`bp docs comments resolve`](#bp-docs-comments-resolve)                   | Resolve a thread of comments                                                |
| [`bp docs comments reopen`](#bp-docs-comments-reopen)                     | Reopen a resolved thread of comments                                        |
| [`bp docs comments edit`](#bp-docs-comments-edit)                         | Change a comment of yours                                                   |
| [`bp docs comments delete`](#bp-docs-comments-delete)                     | Delete a comment                                                            |
| [`bp docs comments react`](#bp-docs-comments-react)                       | React to a comment with an emoji: one emoji, or :shortcode: of a custom one |
| [`bp docs comments unreact`](#bp-docs-comments-unreact)                   | Take a reaction of yours back                                               |
| [`bp docs approvals`](#bp-docs-approvals)                                 | Approve a version of a page, or ask for changes                             |
| [`bp docs approvals list`](#bp-docs-approvals-list)                       | List the decisions on a version of a page                                   |
| [`bp docs approvals approve`](#bp-docs-approvals-approve)                 | Approve a version of a page                                                 |
| [`bp docs approvals request-changes`](#bp-docs-approvals-request-changes) | Ask for changes to a version of a page                                      |
| [`bp docs access`](#bp-docs-access)                                       | Read and change who may open a page                                         |
| [`bp docs access get`](#bp-docs-access-get)                               | Show who may open a page, and how                                           |
| [`bp docs access set`](#bp-docs-access-set)                               | Change who may open a page                                                  |
| [`bp docs owners`](#bp-docs-owners)                                       | Add or remove the owners of a page                                          |
| [`bp docs owners add`](#bp-docs-owners-add)                               | Make members owners of a page                                               |
| [`bp docs owners rm`](#bp-docs-owners-rm)                                 | Remove owners of a page                                                     |
| [`bp docs guests`](#bp-docs-guests)                                       | Invite people outside the workspace to read a page                          |
| [`bp docs guests list`](#bp-docs-guests-list)                             | List the guests of a page                                                   |
| [`bp docs guests invite`](#bp-docs-guests-invite)                         | Invite people to read a page, by email                                      |
| [`bp docs guests revoke`](#bp-docs-guests-revoke)                         | Revoke the invitation of guests of a page                                   |
| [`bp docs properties`](#bp-docs-properties)                               | Read and change the status, review and labels of a page                     |
| [`bp docs properties get`](#bp-docs-properties-get)                       | Show the status, review date, reviewers and labels of a page                |
| [`bp docs properties set`](#bp-docs-properties-set)                       | Change the status, review date, reviewers or labels of a page               |
| [`bp docs labels`](#bp-docs-labels)                                       | Manage the label categories and their values                                |
| [`bp docs labels list`](#bp-docs-labels-list)                             | List the label categories and their values                                  |
| [`bp docs labels add`](#bp-docs-labels-add)                               | Add a label category                                                        |
| [`bp docs labels update`](#bp-docs-labels-update)                         | Change a label category                                                     |
| [`bp docs labels rm`](#bp-docs-labels-rm)                                 | Delete a label category and its values                                      |
| [`bp docs labels values`](#bp-docs-labels-values)                         | Manage the values of a label category                                       |
| [`bp docs labels values add`](#bp-docs-labels-values-add)                 | Add a value to a label category                                             |
| [`bp docs labels values update`](#bp-docs-labels-values-update)           | Change or move a value of a label category                                  |
| [`bp docs labels values rm`](#bp-docs-labels-values-rm)                   | Delete a value of a label category                                          |
| [`bp docs link`](#bp-docs-link)                                           | Link a page to projects and tasks                                           |
| [`bp docs unlink`](#bp-docs-unlink)                                       | Unlink a page from projects and tasks                                       |
| [`bp docs read-first`](#bp-docs-read-first)                               | The pages newcomers read first: of the workspace, a group or a project      |
| [`bp docs read-first list`](#bp-docs-read-first-list)                     | List the pages to read first, in their order                                |
| [`bp docs read-first pin`](#bp-docs-read-first-pin)                       | Add pages to read first, at the end of the list                             |
| [`bp docs read-first unpin`](#bp-docs-read-first-unpin)                   | Take pages out of the pages to read first                                   |
| [`bp docs read-first order`](#bp-docs-read-first-order)                   | Order the pages to read first                                               |
| [`bp docs editors`](#bp-docs-editors)                                     | List who has a page open now                                                |

## bp docs list

List the folders and pages of a folder.

Shorter: `bp docs ls`.

```sh
bp docs list [options] [folder]
```

Without folder, the root. `--tree` lists the folders under it too, as deep as they go (100 entries at most); `--project` lists the pages linked to a project instead. In the interactive view, as in a file explorer, Enter opens a folder or a page, Backspace goes up to the parent folder, and ctrl+o previews a page with its pictures.

| Flag                      | Does                                             |
| ------------------------- | ------------------------------------------------ |
| `--limit, -L <number>`    | shows at most this number of items (default: 30) |
| `--all`                   | shows every item, fetching all the pages         |
| `--tree, -t`              | lists the subfolders' content too                |
| `--project, -p <project>` | lists the pages linked to this project instead   |

## bp docs show

Show a page.

Shorter: `bp docs cat`.

```sh
bp docs show [options] <page>
```

Rendered in the interactive mode, with its pictures; in plain text its Markdown, links named and widgets as text; as it is with `--raw` in every mode. When it opens in the reader, e edits it; tab goes to a diagram or formula, which enter then edits alone, in your editor when one is set.

| Flag                     | Does                                           |
| ------------------------ | ---------------------------------------------- |
| `--version, -V <number>` | shows this version number                      |
| `--raw`                  | prints its Markdown as it is                   |
| `--web, -W`              | opens it in the browser rather than showing it |

## bp docs create

Create a page.

Shorter: `bp docs new`.

```sh
bp docs create [options] <title>
```

Empty, or holding the text of `--body`, `--body-file` or `--editor`, or a copy of the page of `--template`. In the root without `--folder`.

| Flag                      | Does                                                                          |
| ------------------------- | ----------------------------------------------------------------------------- |
| `--folder <folder>`       | creates it in this folder                                                     |
| `--template <page>`       | starts from this template, or any page                                        |
| `--project, -p <project>` | links it to this project                                                      |
| `--body, -b <Markdown>`   | the text, in Markdown                                                         |
| `--body-file, -F <file>`  | reads the text, in Markdown, from this file; - reads stdin                    |
| `--editor, -e`            | writes the text in the editor (`$VISUAL`, `$EDITOR` or the editor preference) |

## bp docs import

Import Markdown or HTML files as pages.

```sh
bp docs import [options] <file...>
```

Each file makes a page named after its first heading (the title of HTML), else its file name; - reads stdin. The format comes from the extension (.html, .htm), else `--format`. 1 MiB a file at most.

| Flag                    | Does                        |
| ----------------------- | --------------------------- |
| `--folder <folder>`     | imports them in this folder |
| `--format, -f <format>` | the format: md or html      |

## bp docs export

Export a page to Markdown, HTML, PDF or Word.

```sh
bp docs export [options] <page>
```

Written to stdout, or to the file of `--output`. PDF and Word go to a file when stdout is a terminal.

| Flag                    | Does                                                   |
| ----------------------- | ------------------------------------------------------ |
| `--format, -f <format>` | the format: md, html, pdf or docx (default: "md")      |
| `--output, -o <file>`   | writes it to this file                                 |
| `--toc`                 | starts with a table of contents (html, pdf, docx)      |
| `--comments`            | adds the comment threads as endnotes (html, pdf, docx) |
| `--paper <size>`        | the size of a PDF’s paper: a4 or letter                |

## bp docs edit

Change the text of a page.

```sh
bp docs edit [options] <page>
```

Its Markdown, from `--body` or `--body-file`, or written in the editor (`--editor`, and by default in the interactive mode), is saved as a new version. If someone saved the page meanwhile, nothing is saved and bp exits with code 6: read it again and write the change on it.

| Flag                     | Does                                                                          |
| ------------------------ | ----------------------------------------------------------------------------- |
| `--body, -b <Markdown>`  | the text, in Markdown                                                         |
| `--body-file, -F <file>` | reads the text, in Markdown, from this file; - reads stdin                    |
| `--editor, -e`           | writes the text in the editor (`$VISUAL`, `$EDITOR` or the editor preference) |

## bp docs rename

Rename a page.

Shorter: `bp docs mv`.

```sh
bp docs rename [options] <page> <title>
```

## bp docs move

Move a page to another folder, or link it into one more.

```sh
bp docs move [options] <page>
```

`--to` moves the page to the folder (/ for the root); with `--link`, the page stays where it is and shows in that folder too. `--unlink` takes it out of a folder it is linked into.

| Flag                | Does                                       |
| ------------------- | ------------------------------------------ |
| `--to <folder>`     | the folder to move it to                   |
| `--link`            | links it into the folder of `--to` instead |
| `--unlink <folder>` | unlinks it from this folder                |

## bp docs trash

Put pages in the trash.

Shorter: `bp docs rm`.

`bp d restore` takes them out; `bp d trash ls` lists the trash, `bp d trash empty` deletes it for good. A page named ls or empty is written with its path: /ls. Without arguments in the interactive mode, the trash opens: r restores, d deletes for good.

## bp docs trash list

List the pages and folders in the trash.

Shorter: `bp docs trash ls`.

```sh
bp docs trash list [options]
```

## bp docs trash empty

Delete every page and folder of the trash for good.

```sh
bp docs trash empty [options]
```

Those I manage, as `bp d trash ls` lists them. They can’t be restored.

## bp docs restore

Take pages out of the trash.

```sh
bp docs restore [options] <page...>
```

A page is named by its id or its name, as `bp d trash ls` lists them. It goes back to its folder.

## bp docs purge

Delete pages of the trash for good.

```sh
bp docs purge [options] <page...>
```

A page is named by its id or its name, as `bp d trash ls` lists them. It can’t be restored.

## bp docs search

Search the pages by words of their names and text.

```sh
bp docs search [options] <words...>
```

Pages whose name or text holds words starting with each one, best first.

| Flag                   | Does                                                             |
| ---------------------- | ---------------------------------------------------------------- |
| `--limit, -L <number>` | shows at most this number of items (default: 30)                 |
| `--all`                | shows every item, fetching all the pages                         |
| `--label, -l <label>`  | pages with this label, category::value (repeat it)               |
| `--labels <filter>`    | a label filter, such as status::draft and not team::\[ops, web\] |

## bp docs recent

List the pages I opened last.

```sh
bp docs recent [options]
```

## bp docs favorites

List my favorite pages.

Shorter: `bp docs fav`.

```sh
bp docs favorites [options]
```

## bp docs shared

List the pages and folders shared with me.

```sh
bp docs shared [options]
```

Those I see while I don’t see the folder they are in, so `bp d ls` doesn’t list them.

## bp docs favorite

Add pages to my favorites.

```sh
bp docs favorite [options] <page...>
```

## bp docs unfavorite

Take pages out of my favorites.

```sh
bp docs unfavorite [options] <page...>
```

## bp docs follow

Follow the changes of pages: I get notified of them.

```sh
bp docs follow [options] <page...>
```

## bp docs unfollow

Stop following the changes of pages.

```sh
bp docs unfollow [options] <page...>
```

## bp docs templates

List the templates.

## bp docs templates list

List the templates, the pages `bp d create` `--template` starts from.

Shorter: `bp docs templates ls`.

```sh
bp docs templates list [options]
```

## bp docs template

Make a page a template, or a page again.

```sh
bp docs template [options] <page> <on|off>
```

`bp d templates ls` lists the templates; `bp d create` `--template` starts a page from one.

## bp docs versions

Read the versions of a page, and restore one.

Shorter: `bp docs v`.

A version is named by its number, as `bp d versions ls` shows it. Each save of a page is a version; restoring one saves it again as the latest.

## bp docs versions list

List the versions of a page, the latest first.

Shorter: `bp docs versions ls`.

```sh
bp docs versions list [options] <page>
```

WHO saved a version is empty when the server did not keep it yet. CHANGES counts the blocks (paragraphs, headings, list items...) each version added (+), changed (~) and removed (-). In the interactive mode Enter reads a version, ctrl+o previews it with its pictures and d shows its changes.

## bp docs versions show

Show a version of a page.

Shorter: `bp docs versions cat`.

```sh
bp docs versions show [options] <page> <version>
```

Rendered in the interactive mode, with its pictures; its Markdown in plain text, and with `--raw` in every mode. The same as `bp d show` `--version`.

| Flag    | Does                         |
| ------- | ---------------------------- |
| `--raw` | prints its Markdown as it is |

## bp docs versions diff

Show what a version changed, block by block.

```sh
bp docs versions diff [options] <page> [version]
```

The blocks (paragraphs, headings, list items...) the version added (+), removed (-) or changed (- before, + after), from the version before it; the latest version by default.

## bp docs versions restore

Restore a version of a page: saved again as its latest version.

```sh
bp docs versions restore [options] <page> <version>
```

## bp docs history

Show the history of a block of a page, the latest first.

```sh
bp docs history [options] <page> <block>
```

A block is a top-level paragraph, heading, list... of the page, named by its id: the completion lists them with their text.

## bp docs backlinks

List the pages that link to a page.

```sh
bp docs backlinks [options] <page>
```

## bp docs comments

Read and write the comments of a page.

Shorter: `bp docs cm`.

Comments come in threads, on the page or on one of its blocks. A comment is named by its place, as `bp d comments ls` shows it (1.2: the second comment of the first thread), or by its id; a thread by its number (1), or by any of its comments.

## bp docs comments list

List the comment threads of a page, oldest first.

Shorter: `bp docs comments ls`.

```sh
bp docs comments list [options] <page>
```

## bp docs comments add

Comment on a page, in a new thread.

```sh
bp docs comments add [options] <page>
```

The comment is Markdown, without headings or tables, from `--body`, `--body-file` or the editor; without them, the editor opens in interactive mode. `--block` opens the thread on one block of the page, the whole page otherwise.

| Flag                     | Does                                                                          |
| ------------------------ | ----------------------------------------------------------------------------- |
| `--block <block>`        | opens the thread on this block of the page, by id: the completion lists them  |
| `--body, -b <Markdown>`  | the text, in Markdown                                                         |
| `--body-file, -F <file>` | reads the text, in Markdown, from this file; - reads stdin                    |
| `--editor, -e`           | writes the text in the editor (`$VISUAL`, `$EDITOR` or the editor preference) |

## bp docs comments reply

Reply in the thread of a comment.

```sh
bp docs comments reply [options] <page> <comment>
```

The reply is Markdown, without headings or tables, from `--body`, `--body-file` or the editor; without them, the editor opens in interactive mode.

| Flag                     | Does                                                                          |
| ------------------------ | ----------------------------------------------------------------------------- |
| `--body, -b <Markdown>`  | the text, in Markdown                                                         |
| `--body-file, -F <file>` | reads the text, in Markdown, from this file; - reads stdin                    |
| `--editor, -e`           | writes the text in the editor (`$VISUAL`, `$EDITOR` or the editor preference) |

## bp docs comments resolve

Resolve a thread of comments.

```sh
bp docs comments resolve [options] <page> <thread>
```

## bp docs comments reopen

Reopen a resolved thread of comments.

```sh
bp docs comments reopen [options] <page> <thread>
```

## bp docs comments edit

Change a comment of yours.

```sh
bp docs comments edit [options] <page> <comment>
```

The new text comes from `--body`, `--body-file` or the editor, opened on the comment; without them, the editor opens in interactive mode.

| Flag                     | Does                                                                          |
| ------------------------ | ----------------------------------------------------------------------------- |
| `--body, -b <Markdown>`  | the text, in Markdown                                                         |
| `--body-file, -F <file>` | reads the text, in Markdown, from this file; - reads stdin                    |
| `--editor, -e`           | writes the text in the editor (`$VISUAL`, `$EDITOR` or the editor preference) |

## bp docs comments delete

Delete a comment.

Shorter: `bp docs comments rm`.

```sh
bp docs comments delete [options] <page> <comment>
```

## bp docs comments react

React to a comment with an emoji: one emoji, or :shortcode: of a custom one.

```sh
bp docs comments react [options] <page> <comment> <emoji>
```

## bp docs comments unreact

Take a reaction of yours back.

```sh
bp docs comments unreact [options] <page> <comment> <emoji>
```

## bp docs approvals

Approve a version of a page, or ask for changes.

Decisions are on a version of the page: the latest one unless `--version`. Members and guests with `--can-approve` decide.

## bp docs approvals list

List the decisions on a version of a page.

Shorter: `bp docs approvals ls`.

```sh
bp docs approvals list [options] <page>
```

| Flag                     | Does                                      |
| ------------------------ | ----------------------------------------- |
| `--version, -V <number>` | the version number, the latest by default |

## bp docs approvals approve

Approve a version of a page.

```sh
bp docs approvals approve [options] <page>
```

| Flag                     | Does                                      |
| ------------------------ | ----------------------------------------- |
| `--version, -V <number>` | the version number, the latest by default |
| `--note, -n <note>`      | a note with the decision                  |

## bp docs approvals request-changes

Ask for changes to a version of a page.

```sh
bp docs approvals request-changes [options] <page>
```

| Flag                     | Does                                      |
| ------------------------ | ----------------------------------------- |
| `--version, -V <number>` | the version number, the latest by default |
| `--note, -n <note>`      | a note with the decision                  |

## bp docs access

Read and change who may open a page.

Each entry gives a level, view, comment, edit or manage, to the workspace’s members, a member, a group, or a project’s members. A page also gets the access of its folders, unless it is restricted: then only its own entries count.

## bp docs access get

Show who may open a page, and how.

```sh
bp docs access get [options] <page>
```

## bp docs access set

Change who may open a page.

```sh
bp docs access set [options] <page>
```

Changes only the entries given, and keeps the others: `--member` alice@example.com=edit, `--group` design=comment, `--project` mobile=view, `--workspace` view; none takes an access away. `--restricted=false` gives the page the access of its folders again.

| Flag                            | Does                                                                                       |
| ------------------------------- | ------------------------------------------------------------------------------------------ |
| `--restricted`                  | only the page’s own entries count, not its folders'                                        |
| `--workspace <level>`           | the level of the workspace’s members: view, comment, edit, manage, or none to take it away |
| `--member <member=level>`       | a member’s access: member=level (repeat it)                                                |
| `--group <group=level>`         | a group’s access: group=level (repeat it)                                                  |
| `--project, -p <project=level>` | the access of a project’s members: project=level (repeat it)                               |

## bp docs owners

Add or remove the owners of a page.

An owner manages the page, whatever its access. A member is named by email, name, id or me.

## bp docs owners add

Make members owners of a page.

```sh
bp docs owners add [options] <page> <member...>
```

## bp docs owners rm

Remove owners of a page.

Shorter: `bp docs owners remove`.

```sh
bp docs owners rm [options] <page> <member...>
```

## bp docs guests

Invite people outside the workspace to read a page.

A guest gets a link by email to read the page, and to approve it with `--can-approve`. A guest is named by email or id.

## bp docs guests list

List the guests of a page.

Shorter: `bp docs guests ls`.

```sh
bp docs guests list [options] <page>
```

## bp docs guests invite

Invite people to read a page, by email.

```sh
bp docs guests invite [options] <page> <email...>
```

| Flag            | Does                                          |
| --------------- | --------------------------------------------- |
| `--can-approve` | they may approve the page, or ask for changes |

## bp docs guests revoke

Revoke the invitation of guests of a page.

Shorter: `bp docs guests rm`.

```sh
bp docs guests revoke [options] <page> <guest...>
```

## bp docs properties

Read and change the status, review and labels of a page.

Shorter: `bp docs props`.

## bp docs properties get

Show the status, review date, reviewers and labels of a page.

```sh
bp docs properties get [options] <page>
```

## bp docs properties set

Change the status, review date, reviewers or labels of a page.

```sh
bp docs properties set [options] <page>
```

Changes only what the flags give. A label is category::value, from `bp d labels ls`; none clears the status or the review date.

| Flag                      | Does                                                                   |
| ------------------------- | ---------------------------------------------------------------------- |
| `--status <status>`       | the status: draft, in_progress, in_review, published, archived or none |
| `--review-date <day>`     | the day to review it by, YYYY-MM-DD, or none                           |
| `--add-reviewer <member>` | adds this member as a reviewer (repeat it)                             |
| `--rm-reviewer <member>`  | removes this member from the reviewers (repeat it)                     |
| `--add-label <label>`     | adds this label (repeat it)                                            |
| `--rm-label <label>`      | removes this label (repeat it)                                         |

## bp docs labels

Manage the label categories and their values.

Shorter: `bp docs lb`.

A label is a value of a category, written category::value (status::draft). A category is single-choice unless `--multiple`. The page label categories are the workspace’s: `bp d properties set` gives labels to a page.

## bp docs labels list

List the label categories and their values.

Shorter: `bp docs labels ls`.

```sh
bp docs labels list [options]
```

## bp docs labels add

Add a label category.

Shorter: `bp docs labels create`.

```sh
bp docs labels add [options] <name> [value...]
```

| Flag                          | Does                                                          |
| ----------------------------- | ------------------------------------------------------------- |
| `--short <name>`              | a short name of 1 to 5 characters, shown where space is short |
| `--color <color>`             | its color, such as #0a6cb0                                    |
| `--description <description>` | its description                                               |
| `--multiple`                  | a page may have several of its values                         |
| `--priority <priority>`       | its priority, from 0 (shown first) to 5 (last)                |

## bp docs labels update

Change a label category.

Shorter: `bp docs labels edit`.

```sh
bp docs labels update [options] <category>
```

| Flag                          | Does                                                          |
| ----------------------------- | ------------------------------------------------------------- |
| `--name <name>`               | the new name                                                  |
| `--short <name>`              | a short name of 1 to 5 characters, shown where space is short |
| `--color <color>`             | its color, such as #0a6cb0                                    |
| `--description <description>` | its description                                               |
| `--multiple`                  | a page may have several of its values                         |
| `--priority <priority>`       | its priority, from 0 (shown first) to 5 (last)                |

## bp docs labels rm

Delete a label category and its values.

Shorter: `bp docs labels remove`, `bp docs labels delete`.

```sh
bp docs labels rm [options] <category>
```

## bp docs labels values

Manage the values of a label category.

Shorter: `bp docs labels v`.

## bp docs labels values add

Add a value to a label category.

Shorter: `bp docs labels values create`.

```sh
bp docs labels values add [options] <category> <value>
```

| Flag                          | Does                                                          |
| ----------------------------- | ------------------------------------------------------------- |
| `--short <name>`              | a short name of 1 to 5 characters, shown where space is short |
| `--color <color>`             | its color, such as #0a6cb0                                    |
| `--description <description>` | its description                                               |

## bp docs labels values update

Change or move a value of a label category.

Shorter: `bp docs labels values edit`.

```sh
bp docs labels values update [options] <category> <value>
```

| Flag                          | Does                                                          |
| ----------------------------- | ------------------------------------------------------------- |
| `--name <name>`               | the new name                                                  |
| `--position <position>`       | its new position in the category, from 0                      |
| `--short <name>`              | a short name of 1 to 5 characters, shown where space is short |
| `--color <color>`             | its color, such as #0a6cb0                                    |
| `--description <description>` | its description                                               |

## bp docs labels values rm

Delete a value of a label category.

Shorter: `bp docs labels values remove`, `bp docs labels values delete`.

```sh
bp docs labels values rm [options] <category> <value>
```

## bp docs link

Link a page to projects and tasks.

```sh
bp docs link [options] <page>
```

A linked page shows in the project’s pages, or in the task’s (`bp t pages`). `bp d move` `--link` files a page in one more folder.

| Flag                      | Does                                 |
| ------------------------- | ------------------------------------ |
| `--project, -p <project>` | a project, by slug or id (repeat it) |
| `--task, -t <task>`       | a task, such as #124 (repeat it)     |

## bp docs unlink

Unlink a page from projects and tasks.

```sh
bp docs unlink [options] <page>
```

| Flag                      | Does                                 |
| ------------------------- | ------------------------------------ |
| `--project, -p <project>` | a project, by slug or id (repeat it) |
| `--task, -t <task>`       | a task, such as #124 (repeat it)     |

## bp docs read-first

The pages newcomers read first: of the workspace, a group or a project.

Shorter: `bp docs rf`.

The workspace’s list by default; `--group` for a group of members, `--project` for a project’s members. Pinning, unpinning and ordering take a workspace admin.

## bp docs read-first list

List the pages to read first, in their order.

Shorter: `bp docs read-first ls`.

```sh
bp docs read-first list [options]
```

| Flag                      | Does                                                         |
| ------------------------- | ------------------------------------------------------------ |
| `--group <group>`         | the pages of this group of members                           |
| `--project, -p <project>` | the pages of this project’s members                          |
| `--all`                   | every pinned page, those I can’t open too (workspace admins) |

## bp docs read-first pin

Add pages to read first, at the end of the list.

```sh
bp docs read-first pin [options] <page...>
```

| Flag                      | Does                                |
| ------------------------- | ----------------------------------- |
| `--group <group>`         | the pages of this group of members  |
| `--project, -p <project>` | the pages of this project’s members |

## bp docs read-first unpin

Take pages out of the pages to read first.

```sh
bp docs read-first unpin [options] <page...>
```

| Flag                      | Does                                |
| ------------------------- | ----------------------------------- |
| `--group <group>`         | the pages of this group of members  |
| `--project, -p <project>` | the pages of this project’s members |

## bp docs read-first order

Order the pages to read first.

```sh
bp docs read-first order [options] <page...>
```

The pages given come first, in this order; the other pinned pages keep their order after them.

| Flag                      | Does                                |
| ------------------------- | ----------------------------------- |
| `--group <group>`         | the pages of this group of members  |
| `--project, -p <project>` | the pages of this project’s members |

## bp docs editors

List who has a page open now.

```sh
bp docs editors [options] <page>
```
