---
title: Install bp
description: Get bp on your computer, check that it works, and let Tab finish your commands.
sidebar: { order: 2 }
---

> [!NOTE]
> `bp` isn't released yet. Packages for macOS, Windows and Linux will come with the first release. Until then, the only way is to build it from its source, which changes every day.

## Before you start

You need [Git](https://git-scm.com) and [Go](https://go.dev/doc/install), the language `bp` is written in.

## Build it from its source

1. Get the code, and go into its folder:

    ```sh
    git clone --branch next https://github.com/busypeopleapp/cli.git
    cd cli
    ```

2. Build `bp` and install it:

    ```sh
    go install ./cmd/bp
    ```

3. Check that it answers:

    ```sh
    bp version
    ```

"Command not found"? Go puts programs in the folder `go/bin` of your home folder, and your terminal must look there. On macOS and Linux, add this line to `~/.zshrc` or `~/.bashrc`, then open a new terminal:

```sh
export PATH="$PATH:$(go env GOPATH)/bin"
```

**To update it,** run `git pull` in the folder, then `go install ./cmd/bp` again.

## Let Tab finish your commands

**Completion** means that you type the start of a word, press Tab, and the terminal writes the rest. With `bp` it knows the commands, their options, and what is in your workspace: projects, tasks, people. It is the best way to discover what you can type.

Your **shell** is the program that reads what you type in the terminal: usually zsh on macOS, bash on Linux, PowerShell on Windows.

| Shell          | What to do                                                                                                                              |
| -------------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| zsh            | Add `source <(bp completion zsh)` to `~/.zshrc`, after `compinit`                                                                       |
| zsh, oh-my-zsh | Run `mkdir -p $ZSH_CUSTOM/plugins/bp && bp completion zsh > $ZSH_CUSTOM/plugins/bp/_bp`, then add `bp` to `plugins=(...)` in `~/.zshrc` |
| bash           | Add `eval "$(bp completion bash)"` to `~/.bashrc`                                                                                       |
| fish           | Run `bp completion fish > ~/.config/fish/completions/bp.fish`                                                                           |
| PowerShell     | Run `bp completion pwsh > bp.ps1`, then add `. path/to/bp.ps1` to `$PROFILE`                                                            |

Open a new terminal, type `bp ta`, and press Tab: it becomes `bp tasks`.

## Check everything

```sh
bp doctor
```

`bp doctor` looks at your setup: folder, sessions, servers, clock, completion, colors, images, editor. Next to each problem, it says how to fix it.

## Go further

- **What it knows of your workspace** when you press Tab is kept for a minute: something created just now may take that long to be offered.
- **Part of a name is enough:** in zsh, bash and PowerShell, `bp docs show road`, then Tab, offers the page "Roadmap", wherever it is.
- **To remove bp,** sign out with `bp auth logout --all`, delete the program (`rm "$(which bp)"` on macOS and Linux) and the folder that `bp config path` gave you.

## Where to go next

- [Sign in](../sign-in/)
- [Fix a problem with bp](../fix-a-problem/)
