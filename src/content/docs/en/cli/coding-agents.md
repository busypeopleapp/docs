---
title: Give bp to a coding agent
description: Let Claude Code, Codex, Cursor or another agent read and change your workspace through bp.
sidebar: { order: 16 }
---

A **coding agent** is an assistant that works in your terminal or your code editor, and can run commands. With `bp`, it can read a task before coding it, then comment on it or complete it.

`bp` gives it a **skill**: a sheet that explains how to use `bp`, when to ask you first, and what never to do.

## Before you start

- [Sign in](../sign-in/) yourself: the agent uses your session.
- **It acts as you,** with all your rights. Others see your name on what it writes.
- **What it reads** goes to the company that runs the agent. Follow the rules of your organization.

## Install the skill

```sh
bp skill add
```

`bp` finds the agents of your computer, and asks which ones to teach, and whether it is for this folder or everywhere. In one line:

```sh
bp skill add --agent claude --global
```

| Agent                     | Name       |
| ------------------------- | ---------- |
| Claude Code               | `claude`   |
| Codex                     | `codex`    |
| Cursor                    | `cursor`   |
| Gemini CLI                | `gemini`   |
| GitHub Copilot            | `copilot`  |
| OpenCode                  | `opencode` |
| Those that read `.agents` | `agents`   |

`bp skill list` shows where it is installed.

## An example

Karim asks his agent: "Read task 124, fix the bug it describes, then comment on the task with what you changed." The agent reads the task with `bp tasks show 124 --json`, works, then asks before it comments. Karim says yes, and the comment appears under his name.

## What the skill tells the agent

- Never wait for an answer in a full screen view, and read data as JSON.
- Ask you before it creates, changes, posts or deletes anything, unless you asked for exactly that.
- Never show or copy your token.

These are instructions, not a lock: the agent could still do all that you can. Keep the confirmation of commands turned on in your agent.

## Try it yourself

1. Install the skill, and open a new conversation with your agent.
2. Ask: "What are my open tasks in BusyPeople?"
3. It runs `bp`, and gives you the list. Compare with `bp tasks mine`.

## Go further

- **After an update of `bp`,** run `bp skill update --all`: the skill also holds the list of the commands. `bp doctor` reminds you.
- **To remove it:** `bp skill remove --global`. `bp` only removes what it wrote.
- **Read it:** `bp skill show`.
- **Another way:** an AI app without a terminal, such as a chat assistant, connects [through MCP](../../account/connected-apps/), where you choose what it may do.

## Where to go next

- [Use bp in scripts](../scripts/)
- Reference: [`bp skill`](../reference/skill/)
