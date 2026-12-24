---
# Written by `pnpm commands` from the help of bp: don’t edit it.
title: 'bp config'
description: 'Read and change the preferences of config.toml.'
editUrl: false
sidebar: { order: 33 }
---

Read and change the preferences of config.toml.

Shorter: `bp cfg`.

| Command                               | Does                                              |
| ------------------------------------- | ------------------------------------------------- |
| [`bp config list`](#bp-config-list)   | List the preferences and their values             |
| [`bp config get`](#bp-config-get)     | Print a preference’s value, empty for the default |
| [`bp config set`](#bp-config-set)     | Set a preference                                  |
| [`bp config unset`](#bp-config-unset) | Set a preference back to its default              |
| [`bp config path`](#bp-config-path)   | Print the config folder                           |
| [`bp config edit`](#bp-config-edit)   | Open config.toml in the editor                    |

## bp config list

List the preferences and their values.

Shorter: `bp config ls`.

```sh
bp config list [options]
```

## bp config get

Print a preference’s value, empty for the default.

```sh
bp config get [options] <key>
```

## bp config set

Set a preference.

```sh
bp config set [options] <key> <value>
```

## bp config unset

Set a preference back to its default.

```sh
bp config unset [options] <key>
```

## bp config path

Print the config folder.

```sh
bp config path [options]
```

## bp config edit

Open config.toml in the editor.

```sh
bp config edit [options]
```

Opens config.toml in the editor: the editor preference, else `$VISUAL`, else `$EDITOR`, else vi (notepad on Windows). The file is created when there is none. bp tells what is wrong in it once the editor quits.
