---
# Written by `pnpm commands` from the help of bp: don’t edit it.
title: 'bp completion'
description: 'Print the completion script of a shell (bash, zsh, fish, pwsh).'
editUrl: false
sidebar: { order: 38 }
---

Print the completion script of a shell (bash, zsh, fish, pwsh).

Prints the script that completes the commands, flags and values of bp in a shell. To load it:

```text
bash  add 'eval "$(bp completion bash)"' to ~/.bashrc
zsh   add "source <(bp completion zsh)" to ~/.zshrc, after compinit; with oh-my-zsh:
      mkdir -p $ZSH_CUSTOM/plugins/bp && bp completion zsh > $ZSH_CUSTOM/plugins/bp/_bp
      then add bp to plugins=(...) in ~/.zshrc
fish  bp completion fish > ~/.config/fish/completions/bp.fish
pwsh  bp completion pwsh > bp.ps1, then add ". path/to/bp.ps1" to $PROFILE
```

Values complete from what they start with, or from a part of their name
when none does: "`bp d show` road\<Tab>" offers the id of Specs/roadmap.

| Command                                     | Does                                |
| ------------------------------------------- | ----------------------------------- |
| [`bp completion bash`](#bp-completion-bash) | Print the completion script of bash |
| [`bp completion zsh`](#bp-completion-zsh)   | Print the completion script of zsh  |
| [`bp completion fish`](#bp-completion-fish) | Print the completion script of fish |
| [`bp completion pwsh`](#bp-completion-pwsh) | Print the completion script of pwsh |

## bp completion bash

Print the completion script of bash.

```sh
bp completion bash [options]
```

## bp completion zsh

Print the completion script of zsh.

```sh
bp completion zsh [options]
```

## bp completion fish

Print the completion script of fish.

```sh
bp completion fish [options]
```

## bp completion pwsh

Print the completion script of pwsh.

```sh
bp completion pwsh [options]
```
