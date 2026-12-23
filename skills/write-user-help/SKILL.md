---
name: write-user-help
description: What a help page for the people who use BusyPeople must contain. It is complete and explicit, answers first-time users and experts on the same page, defines every concept (task, kanban, sprint...), and shows examples and guides to try it yourself. Use when writing, rewriting or reviewing a page of the user help, in any section but server/ and developers/.
---

# Write user help

The reader may never have used a tool like this one. Another reader uses it every day and wants the exact limit. The same page serves both. The `write-a-page` skill covers the form (folders, frontmatter, links); this one covers what the page says.

## The four rules

1. **Complete and explicit.** Cover the whole topic: every option on the screen, who can use it, what happens next, what can go wrong. Never "just" or "simply", never a step left to guess. When a page gets long, add headings, or split it by question; don't cut the answer.
2. **First-time users and experts.** Start with the simplest case, for someone who knows nothing. Put limits, rights, defaults and special cases under `## Go further`, at the end, so that they are there without getting in the way.
3. **Define the concepts again.** Say what a thing is before how to use it: what a task is, what a kanban is, what a sprint is for. One or two plain sentences and a comparison from everyday life, on each page that depends on it, even if another page did it. Every concept is also in the glossary, `start/glossary`: add a `<Term>` there, in any order (the page sorts them), and link to it, such as `../../start/glossary/#kanban`.
4. **Show, then let them do it.** Give a concrete example with invented people and content, and a guide the reader can follow in their own workspace.

## The page

Take the sections that apply, in this order:

| Section               | What it holds                                                                     |
| --------------------- | --------------------------------------------------------------------------------- |
| Opening, no heading   | What the reader gets, in one or two sentences                                     |
| `## What is a …?`     | The concept, a comparison, when to use it and when not to                         |
| `## Before you start` | The right it takes, what must exist or be turned on                               |
| Steps                 | Numbered; one action each, then what appears on the screen                        |
| `## An example`       | A realistic case, from start to end                                               |
| `## Try it yourself`  | A guided exercise of a few minutes: safe, with its result, and how to undo it     |
| `## Go further`       | For experts: limits, defaults, rights, shortcuts, how it behaves in special cases |
| `## It doesn't work`  | The message on the screen, what it means, what to do                              |
| `## Where to go next` | Two or three links                                                                |

## Screens differ

The menu can be folded, by choice or on a small screen, and the header can be compact: its buttons are then icons without a name. So name the button or the icon to click, never only its place ("on the left"). In the first page of a section, link to `start/tour/#if-the-menu-or-a-button-is-hidden` under `## It doesn't work`.

## Examples and exercises

- Keep the same invented team everywhere: Alice, Karim and Zoé organize an open day, in the workspace "Acme", at `acme.example.com`.
- An exercise only does what a member can do without bothering others: something private, or that they can delete. Say so when others will see it.
- End each exercise with what the reader must see if it worked.

## Facts

Completeness never justifies a guess. Take each fact from the released code (`origin/main`), each label from the app's translations, in each language, and each limit from the server's READMEs or code. A default that an administrator can change is written as such: "usually", "unless your administrator changed it". What you can't check stays out of the page, and goes in your message to the person you work for.

## Before finishing

Read the page twice:

- **As a first-time user:** is there a word nobody explained? A step where you wouldn't know where to click?
- **As an expert:** who can do it, how many, for how long, and what happens to the rest?
