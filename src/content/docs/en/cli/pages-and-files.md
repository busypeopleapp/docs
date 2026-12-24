---
title: Pages and files with bp
description: Read, write, import and export pages from the terminal, and send or download files.
sidebar: { order: 7 }
---

A [**page**](../../documents/write-a-page/) is a document of the workspace, written by several people. Pages are kept in **folders**, as on a computer. In `bp`, the command is `docs`.

## Find a page

```sh
bp docs                       # walk through the folders, full screen
bp docs list Suppliers        # what a folder holds
bp docs search caterer        # by the words of the text or the title
bp docs recent                # those you opened last
bp docs favorites             # your favorites
```

In the full screen view, Enter opens a folder or a page, and Backspace goes up.

## Read and write

A page is named by its path: its folders, then its title, separated by `/`.

```sh
bp docs show "Suppliers/Shopping list"
bp docs create "Shopping list" --folder Suppliers --body "- [ ] Balloons"
bp docs edit "Suppliers/Shopping list"
```

`edit` opens the text in your editor, in [Markdown](../../documents/import-and-export/): `# Title`, `**bold**`, `- [ ] a box to tick`. Save and close it: `bp` saves a new version.

> [!NOTE]
> Someone saved the page while you were writing? `bp` saves nothing and says so, rather than erase their work. Read the page again, then make your change on it.

## Bring files in, take pages out

```sh
bp docs import rules.md --folder Suppliers
bp docs export "Suppliers/Shopping list" --output list.md
bp docs export "Suppliers/Shopping list" --format docx --output list.docx
```

You can import Markdown and HTML, up to 1 MiB a file. You can export to `md`, `html`, `pdf` and `docx` (Word). PDF needs a converter on the server: without it, `bp` answers **Instance has no PDF converter**.

## Organize and share

| You want to                  | Type                                                                           |
| ---------------------------- | ------------------------------------------------------------------------------ |
| Create a folder              | `bp folders create Suppliers/2027 --parents`                                   |
| Move a page                  | `bp docs move "Suppliers/Shopping list" --to Suppliers/2027`                   |
| Rename it                    | `bp docs rename "Suppliers/Shopping list" "To buy"`                            |
| See who can open it          | `bp docs access get "Suppliers/Shopping list"`                                 |
| Let someone change it        | `bp docs access set "Suppliers/Shopping list" --member karim@example.com=edit` |
| Let someone external read it | `bp docs guests invite "Suppliers/Shopping list" print@example.com`            |
| Comment on it                | `bp docs comments add "Suppliers/Shopping list" --body "How many?"`            |
| Approve it                   | `bp docs approvals approve "Suppliers/Shopping list"`                          |
| Put it in the trash          | `bp docs trash "Suppliers/Shopping list"`                                      |
| Take it out of the trash     | `bp docs restore "Shopping list"`                                              |

## Go back in time

Each time a page is saved, the former text is kept: that is a [**version**](../../documents/versions/).

```sh
bp docs versions list "Suppliers/Shopping list"      # who, when
bp docs versions diff "Suppliers/Shopping list"      # what the last one changed
bp docs versions restore "Suppliers/Shopping list" 2 # go back to version 2
```

## Files

```sh
bp files upload plan.pdf                                # to the workspace
bp files upload hall.jpg --page "Suppliers/Shopping list"  # at the end of a page
bp files list --type image
bp files download plan.pdf --output ~/Desktop
```

> [!WARNING]
> Every member of the workspace can read a file sent this way. There is no trash for files: `bp files delete` is final.

To send a file in a chat, see [Chats](../chats/#send-a-message).

## Try it yourself

1. Create a page: `bp docs create "My test" --body "Hello"`. Members who can open the top folder see it.
2. Read it: `bp docs show "My test"`.
3. Change it: `bp docs edit "My test"`. Write a line, save, close.
4. See the two texts: `bp docs versions diff "My test"`. The line you added has a `+`.
5. Put it in the trash: `bp docs trash "My test"`.

## Go further

- **Templates:** `bp docs templates list`, then `bp docs create "Meeting of May 4" --template "Meetings/Meeting notes"`.
- **Access levels:** `view`, `comment`, `edit`, `manage`, and `none` to take it away. The rules are those of [Share a page](../../documents/share-a-page/).
- **Images** show in the page when your terminal can draw them: kitty, Ghostty, WezTerm, iTerm2, foot and Windows Terminal do. Elsewhere, you see a blurry version or the name of the image. `bp doctor` tells which.
- **In the reader,** `e` edits the page and `q` quits.

## Where to go next

- [Chats](../chats/)
- Reference: [`bp docs`](../reference/docs/), [`bp folders`](../reference/folders/), [`bp files`](../reference/files/)
