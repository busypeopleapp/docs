---
title: Import and export a page
description: Turn a page into a PDF, a Word file or a web page, and bring an existing text into BusyPeople.
sidebar: { order: 9 }
---

Print a page, send it to someone who doesn't use BusyPeople, or bring in a text written elsewhere.

## Export: which format?

To **export** is to make a file from the page. The page stays where it is, and the file no longer changes: it's a photo of the page at that moment.

| Format       | Choose it to…                                           |
| ------------ | ------------------------------------------------------- |
| **PDF**      | Print, or send a text that must not be changed          |
| **Word**     | Let someone change it in Word, or a similar program     |
| **HTML**     | Open it in a browser, as a web page                     |
| **Markdown** | Use it in another tool, or import it back in BusyPeople |

**Markdown** is a way to write titles and lists with ordinary signs, such as `#` and `-`. Many writing tools can read it.

## Export a page

Anyone who can view a page can export it, unless exports are off in the workspace.

1. Open the **⋯** menu of the page, and choose **Export…**.
2. Choose the **Format**.
3. If you like:
    - **Include its comments** adds them at the end;
    - **Start with a table of contents** lists the titles first;
    - **Paper**, for PDF and Word: **A4** or **US Letter**.
4. Click **Download**.

The arrow next to **Download** offers **Open in a new tab**: useful to print at once. It isn't there for Word.

> [!WARNING]
> A file you send can be passed on to anyone. For a page that will change, or that you may want to take back, [invite the person](../invite-someone-external/) instead.

## Import a text

To **import** is the opposite: BusyPeople creates a page from a file or a text you paste.

1. In **Documents**, open the **⋯** menu at the top, or that of a folder, and choose **Import a page…**.
2. Under **File**, choose a file ending in `.md` (Markdown) or `.html` (web page). Or, under **Paste**, paste the text.
3. Type a **Name**, or leave it blank: the first title becomes the name.
4. Click **Import**. The page opens.

**From Word or Google Docs:** save your text as a web page (HTML) or as Markdown first. For a short text, copy it and paste it straight into a new page.

**Images aren't imported:** they become links. Add them to the page again with `/`, then **File or image**.

## An example

The printer asks for the program. Zoé exports "Program of the day" as a **PDF**, on **A4** paper, and sends it by email. For the caterer, who has to add the menu, she exports it to **Word**.

## Try it yourself

1. Click **⋯**, at the top of **Documents**, then **Import a page…**, then **Paste**.
2. Paste this:

    ```text
    # Pancakes

    - 3 eggs
    - 250 g of flour

    **Let it rest** for one hour.
    ```

3. Click **Import**.

The page "Pancakes" opens, with a list and words in bold. Export it as a PDF to see the result on paper, then move it to the trash.

## Go further

- **Limits:** an import is up to 1 MB. An export is up to 50 MB, unless your administrator chose another limit.
- **What an import keeps:** titles (three levels), lists, to-do lists, tables, quotes, links, code, Mermaid diagrams, bold, italic, underline and strikethrough.
- **There and back:** a page exported to Markdown and imported in the same workspace also keeps its callouts, toggles, formulas, files and links to tasks. Columns, colors of table cells and reminders on dates aren't kept.
- **One page at a time:** a folder can't be exported in one go.
- **PDF** depends on your instance: if it can't make them, the format isn't offered.

## It doesn't work

| You see                                                   | Why, and what to do                                                             |
| --------------------------------------------------------- | ------------------------------------------------------------------------------- |
| No **Export…** or **Import a page…** in the menu          | It's turned off in your workspace, or, to import, you can't add to this folder. |
| "The file is over 1 MB: split it, then import each part." | Cut your text into several files.                                               |
| "Pick a Markdown (.md) or HTML (.html) file."             | Save your text in one of these formats first.                                   |
| "Its images became links…"                                | That's expected: add the images to the page again.                              |
| "The new tab was blocked…"                                | Allow pop-ups for BusyPeople in your browser, or click **Download**.            |
| "This export is over the…"                                | Leave the comments out, or choose another format.                               |

## Where to go next

- [Invite someone external to a page](../invite-someone-external/)
- [Write a page](../write-a-page/)
