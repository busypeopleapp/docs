---
title: Install bp
description: Get bp on Linux, Windows or macOS, keep it up to date, and let Tab finish your commands.
sidebar: { order: 2 }
---

A **terminal** is the window where you type commands: see [what a command line is](../what-is-bp/#what-is-a-command-line). The way to install `bp` depends on your computer:

| Your computer        | What to do                                                                     |
| -------------------- | ------------------------------------------------------------------------------ |
| Debian or Ubuntu     | [Add our repository, then install with `apt`](#debian-and-ubuntu)              |
| Fedora               | [Add our repository, then install with `dnf`](#fedora)                         |
| Windows              | [Download a zip, and put `bp.exe` in a folder that Windows looks in](#windows) |
| macOS                | [Install with Homebrew](#macos), or download an archive                        |
| Another Linux system | [Build it from its source](#build-it-from-its-source)                          |

On Linux and macOS, `sudo` runs a command as the administrator of the computer: it asks for your password, and you need the right to use it.

## Debian and Ubuntu

A **repository** is an address where your system finds programs and their new versions. Once you have added ours, `bp` is updated with everything else. It is tested on Debian stable, and on Ubuntu 22.04 and 24.04.

1. Add the repository, and the key that lets your system check that the packages come from us:

    ```sh
    sudo install -d /etc/apt/keyrings
    sudo curl -fsSL -o /etc/apt/keyrings/busypeople.asc https://packages.busypeople.app/busypeople.asc
    sudo curl -fsSL -o /etc/apt/sources.list.d/busypeople.sources https://packages.busypeople.app/deb/busypeople.sources
    ```

    `curl` isn't found? Install it with `sudo apt install curl`, then start again.

2. Install `bp`:

    ```sh
    sudo apt update
    sudo apt install bp
    ```

3. Check that it answers with its version:

    ```sh
    bp version
    ```

**To update it,** update your system as usual. For `bp` alone: `sudo apt update`, then `sudo apt install --only-upgrade bp`.

**To remove it,** [sign out first](#remove-bp), then:

```sh
sudo apt remove bp
sudo rm /etc/apt/sources.list.d/busypeople.sources /etc/apt/keyrings/busypeople.asc
```

## Fedora

As on Debian and Ubuntu, you add our repository once, and `bp` is then updated with everything else.

1. Add the repository:

    ```sh
    sudo curl -fsSL -o /etc/yum.repos.d/busypeople.repo https://packages.busypeople.app/rpm/busypeople.repo
    ```

2. Install `bp`:

    ```sh
    sudo dnf install bp
    ```

    The first time, `dnf` asks whether to import our key. Its fingerprint must be `704F 9F52 8724 A6DC EF9E 1635 D7BD 9652 A5F8 29CE`.

3. Check that it answers with its version:

    ```sh
    bp version
    ```

**To update it,** update your system as usual. For `bp` alone: `sudo dnf upgrade bp`.

**To remove it,** [sign out first](#remove-bp), then:

```sh
sudo dnf remove bp
sudo rm /etc/yum.repos.d/busypeople.repo
```

## Windows

1. Download the zip for your processor: [Intel or AMD](https://github.com/busypeopleapp/cli/releases/latest/download/bp_windows_amd64.zip), or [ARM](https://github.com/busypeopleapp/cli/releases/latest/download/bp_windows_arm64.zip). These links always give the latest version.
2. Extract the zip, and put `bp.exe` in a folder that you will keep. This one is a good place, and this command in PowerShell creates it:

    ```powershell
    mkdir "$env:LOCALAPPDATA\Programs\bp"
    ```

3. Add this folder to your **PATH**, the list of folders where Windows looks for the programs you type. Open the Start menu, type `environment variables`, and open **Edit environment variables for your account**. Choose **Path**, then **Edit**, then **New**, and type:

    ```text
    %LOCALAPPDATA%\Programs\bp
    ```

4. Confirm with **OK** in each window, open a new terminal, and check that `bp` answers with its version:

    ```powershell
    bp version
    ```

`bp.exe` is signed by BusyPeople. SmartScreen, the protection of Windows, can still warn you, because it doesn't know a new program well. [Check your download](#check-a-download) before you go ahead.

**To update it,** download the zip again with the same link, and replace `bp.exe` with the new one.

**To remove it,** [sign out first](#remove-bp), then delete the folder, and its line in **Path**.

## macOS

With [Homebrew](https://brew.sh), one command installs `bp`, its manual and its completion:

```sh
brew install busypeopleapp/tap/bp
```

Check that it answers with its version:

```sh
bp version
```

**To update it,** run `brew upgrade busypeopleapp/tap/bp`.

**To remove it,** [sign out first](#remove-bp), then run `brew uninstall busypeopleapp/tap/bp`.

### Without Homebrew

`bp` isn't signed by Apple, so macOS blocks it when a browser downloaded it. You check yourself that the file comes from us, then you allow it.

1. Download the archive for your Mac: [Apple silicon](https://github.com/busypeopleapp/cli/releases/latest/download/bp_darwin_arm64.tar.gz) (M1 and later), or [Intel](https://github.com/busypeopleapp/cli/releases/latest/download/bp_darwin_amd64.tar.gz). These links always give the latest version.
2. [Check your download](#check-a-download). Don't go further if the check fails.
3. In the terminal, go into the folder of the download, and take `bp` out of the archive. On Intel, its name has `amd64` in place of `arm64`:

    ```sh
    cd ~/Downloads
    tar -xzf bp_darwin_arm64.tar.gz bp
    ```

4. Allow it:

    ```sh
    xattr -d com.apple.quarantine ./bp
    ```

    "No such xattr"? macOS wasn't blocking it: go on.

5. Put it in a folder where the terminal looks for programs:

    ```sh
    sudo mkdir -p /usr/local/bin
    sudo mv bp /usr/local/bin/
    ```

6. Check that it answers with its version:

    ```sh
    bp version
    ```

**To update it,** do the same again: the links give the new version, which replaces the old one.

**To remove it,** [sign out first](#remove-bp), then run `sudo rm /usr/local/bin/bp`.

## Check a download

For Windows, and for macOS without Homebrew. Homebrew, Debian, Ubuntu and Fedora check what they install themselves.

Each file of a release has an **attestation**: a proof that it was built from the code of `bp`, by our repository on GitHub. The [GitHub CLI](https://cli.github.com), another program to install, checks it. Sign in to GitHub once with `gh auth login`, then, in the folder of the download, with the name of your file:

```sh
gh attestation verify bp_darwin_arm64.tar.gz --repo busypeopleapp/cli
```

An error means that you must not use the file: delete it, and download it again.

Without the GitHub CLI, you can check the signature of `checksums.txt` with `gpg`: the [README of `bp`](https://github.com/busypeopleapp/cli#install) gives the commands.

## Build it from its source

For another system, or to read the code before you run it. You need [Git](https://git-scm.com), make, and [Go](https://go.dev/doc/install), the language `bp` is written in.

1. Get the code of the latest release, and go into its folder:

    ```sh
    git clone --branch main https://github.com/busypeopleapp/cli.git
    cd cli
    ```

2. Build `bp` and install it:

    ```sh
    make install
    ```

3. Check that it answers with its version:

    ```sh
    bp version
    ```

**To update it,** run `git pull` in the folder, then `make install` again.

**To remove it,** [sign out first](#remove-bp), then run `rm "$(which bp)"`, and delete the folder of the code.

## Let Tab finish your commands

**Completion** means that you type the start of a word, press Tab, and the terminal writes the rest. With `bp` it knows the commands, their options, and what is in your workspace: projects, tasks, people. It is the best way to discover what you can type.

Your **shell** is the program that reads what you type in the terminal: usually zsh on macOS, bash on Linux, PowerShell on Windows.

Homebrew and the packages for Debian, Ubuntu and Fedora install the completion of bash, zsh and fish. You may have nothing left to do:

| Shell      | With a package                                                              |
| ---------- | --------------------------------------------------------------------------- |
| bash, fish | Nothing to do. In bash, your system needs its own package `bash-completion` |
| zsh        | Nothing to do on Fedora. On Debian and Ubuntu, follow the table below       |
| PowerShell | Follow the table below                                                      |

With Homebrew, it works once [your shell loads the completion of Homebrew](https://docs.brew.sh/Shell-Completion).

If you installed `bp` another way, set it up yourself:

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
- **The manual in the terminal:** Homebrew and the Linux packages also install man pages. Type `man bp`, or `man bp-tasks` for one command.
- **A new version** reaches Homebrew and the Linux repositories within a few hours of its release.
- **Processors:** each version exists for Intel or AMD (amd64) and for ARM (arm64).

## Remove bp

Before you remove the program:

1. Sign out everywhere, so that no session stays open:

    ```sh
    bp auth logout --all
    ```

2. Ask where `bp` keeps its settings, then delete that folder:

    ```sh
    bp config path
    ```

Then remove the program, the way you installed it: [Debian and Ubuntu](#debian-and-ubuntu), [Fedora](#fedora), [Windows](#windows), [macOS](#macos), or [from its source](#build-it-from-its-source).

## It doesn't work

| You see                                           | Why, and what to do                                                                                                                      |
| ------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| **command not found: bp**, right after installing | Open a new terminal                                                                                                                      |
| The same, on Windows                              | The folder of `bp.exe` isn't in your **Path**: see step 3 of [Windows](#windows)                                                         |
| The same, on macOS                                | `bp` isn't in `/usr/local/bin`: see step 5 of [macOS without Homebrew](#without-homebrew)                                                |
| The same, built from its source                   | Go puts programs in the folder `go/bin` of your home folder. Add `export PATH="$PATH:$(go env GOPATH)/bin"` to `~/.zshrc` or `~/.bashrc` |
| macOS refuses to open `bp`                        | It is still blocked: see steps 2 and 4 of [macOS without Homebrew](#without-homebrew)                                                    |
| Tab offers nothing in zsh, on Debian or Ubuntu    | zsh doesn't look in the folder where the package puts completion: [set it up yourself](#let-tab-finish-your-commands)                    |

## Where to go next

- [Sign in](../sign-in/)
- [Fix a problem with bp](../fix-a-problem/)
