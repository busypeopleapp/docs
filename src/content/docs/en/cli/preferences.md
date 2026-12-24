---
title: Preferences of bp
description: Your text editor, your default project, the colors, your own shortcuts, and the variables bp reads.
sidebar: { order: 15 }
---

```sh
bp config list                    # what you can set, and its value
bp config set theme dark
bp config unset theme             # back to the default
```

| Preference        | Does                                                            | Without it                                              |
| ----------------- | --------------------------------------------------------------- | ------------------------------------------------------- |
| `editor`          | The program where you write long texts                          | `$VISUAL`, then `$EDITOR`, then vi (Notepad on Windows) |
| `default-project` | The project of the commands about tasks, milestones and sprints | `--project` each time                                   |
| `theme`           | `light` or `dark` colors                                        | Those that fit your terminal                            |
| `output`          | `interactive`, `plain`, `json` or `jsonl`                       | Full screen views in a terminal                         |
| `pager`           | The program that shows long texts                               | `$PAGER`, or the one of `bp`                            |
| `images`          | How images are drawn: `kitty`, `iterm`, `sixel` or `blocks`     | What your terminal can do                               |
| `device-name`     | The name of this computer in your sessions, or `none`           | Its own name                                            |

For example, to write in Visual Studio Code: `bp config set editor "code --wait"`.

## Your own shortcuts

An **alias** is a short name that you give to a long command:

```sh
bp alias set late "tasks mine --due-before today"
bp late
```

`bp late` now lists your late tasks. What you type after it is added: `bp late --json`. Options for the whole of `bp` go before it: `bp -w club late`. An alias can't take the name of an existing command. `bp alias list` shows them, and `bp alias rm late` removes one.

## The language

`bp` speaks English and French. It takes the first of these that is set: `--lang`, then the variables `LC_ALL`, `LC_MESSAGES` and `LANG` of your system. To have it always in French, add this line to `~/.zshrc` or `~/.bashrc`:

```sh
alias bp="bp --lang fr"
```

## Go further

**Where it is kept:** `bp config path` gives the folder, usually `~/.config/busypeople`, or `%AppData%\busypeople` on Windows. The file `config.toml` holds your preferences and aliases: `bp config edit` opens it.

**Variables** do the same as options, for a whole terminal or a script. An option wins over its variable.

| Variable                   | Same as, or use                                                                         |
| -------------------------- | --------------------------------------------------------------------------------------- |
| `BP_WORKSPACE`             | `--workspace`                                                                           |
| `BP_TOKEN`                 | A session for scripts: see [Use bp in scripts](../scripts/)                             |
| `BP_NON_INTERACTIVE`, `CI` | `--non-interactive`                                                                     |
| `BP_CONFIG_DIR`            | `--config-dir`                                                                          |
| `BP_CACHE_DIR`             | Where it keeps what it can fetch again                                                  |
| `BP_TIMEOUT`               | `--timeout`                                                                             |
| `BP_NO_IMAGES`, `NO_COLOR` | `--no-images`, `--no-color`                                                             |
| `BP_IMAGES`                | The preference `images`                                                                 |
| `BP_DEVICE_NAME`           | `--device-name`                                                                         |
| `BP_VERBOSE`               | `--verbose`                                                                             |
| `BP_E2EE_PASSPHRASE`       | The passphrase of your [encryption keys](../private-chats/), where there is no keychain |

## Where to go next

- Reference: [`bp config`](../reference/config/), [`bp alias`](../reference/alias/)
