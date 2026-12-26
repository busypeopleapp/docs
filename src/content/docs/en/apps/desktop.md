---
title: Desktop app
description: Install the beta of BusyPeople on macOS, Windows or Linux, add your workspaces, and get the next versions.
---

The desktop app shows BusyPeople in its own window, outside your browser, with all your workspaces side by side. It stays in the menu bar (macOS) or the system tray (Windows and Linux) when you close its window.

> [!NOTE]
> The app is in **beta**: you can install it and use it every day, but it is still being finished, and you may meet problems. The [web app](../web/) remains available, with the same account.

## Before you start

- **The address of your workspace**, such as `acme.example.com`: see [how to find it](../../start/workspaces/#find-your-address).
- **A computer that can run it:**

| Your computer | What it needs                                                                  |
| ------------- | ------------------------------------------------------------------------------ |
| Mac           | macOS 13 or later, Intel or Apple silicon                                      |
| Windows       | Windows 10 or later, on an Intel or AMD processor (64-bit); not on ARM for now |
| Linux         | An Intel, AMD or ARM processor (64-bit)                                        |

## Install it

| Your computer        | How to install the app                                                   |
| -------------------- | ------------------------------------------------------------------------ |
| Mac                  | [With Homebrew](#with-homebrew), or [with a download](#without-homebrew) |
| Windows              | [With the installer](#windows)                                           |
| Ubuntu, Debian       | [With `apt`](#ubuntu-and-debian)                                         |
| Fedora               | [With `dnf`](#fedora)                                                    |
| Another Linux system | [With the AppImage](#another-system)                                     |

The download links of this page always give the latest version. Older ones are on the [releases page](https://github.com/busypeopleapp/desktop/releases), under **Assets**.

### macOS

The app isn't notarized by Apple yet, so macOS blocks it until you allow it.

#### With Homebrew

1. With [Homebrew](https://brew.sh), install the app from the terminal:

    ```sh
    brew install --cask busypeopleapp/tap/desktop
    ```

    You installed the app from the `.dmg` before? Quit it, then add `--force` to this command. Your workspaces stay.

2. Allow it, by removing the mark that macOS puts on downloaded files:

    ```sh
    xattr -dr com.apple.quarantine /Applications/BusyPeople.app
    ```

3. Open BusyPeople from your applications.

#### Without Homebrew

1. Download [BusyPeople for macOS](https://github.com/busypeopleapp/desktop/releases/download/updates/BusyPeople.dmg).
2. Open `BusyPeople.dmg`, and drag BusyPeople to **Applications**.
3. Open BusyPeople from your applications. macOS says that it can't open it: close the message.
4. Open **System Settings**, then **Privacy & Security**, and click **Open Anyway** next to BusyPeople.

> [!WARNING]
> Both ways skip a check of macOS. Do it only with the app installed by Homebrew, which compares the file with its checksum, or with a file from the links of this page. To be sure of that file, [check your download](#check-a-download) first.

### Windows

1. Download [BusyPeople for Windows](https://github.com/busypeopleapp/desktop/releases/download/updates/BusyPeople-setup.exe).
2. Open `BusyPeople-setup.exe`, and follow the installer. It installs the app for you only, so it doesn't need an administrator.
3. Open BusyPeople from the Start menu or the desktop.

The installer is signed by BusyPeople. SmartScreen, the protection of Windows, can still warn you, because it doesn't know a new program well. [Check your download](#check-a-download) before you go ahead.

### Linux

On Ubuntu, Debian and Fedora, you add our **repository** once: the address where your system finds the app and its new versions. The app is then updated with everything else. It is the same repository as the one of [`bp`](../../cli/install/): if you have it already, go to step 2.

#### Ubuntu and Debian

For Ubuntu 24.04, Debian 13, or later.

1. Add the repository, and the key that lets your system check that the packages come from us:

    ```sh
    sudo install -d /etc/apt/keyrings
    sudo curl -fsSL -o /etc/apt/keyrings/busypeople.asc https://packages.busypeople.app/busypeople.asc
    sudo curl -fsSL -o /etc/apt/sources.list.d/busypeople.sources https://packages.busypeople.app/deb/busypeople.sources
    ```

    `curl` isn't found? Install it with `sudo apt install curl`, then start again.

2. Install the app:

    ```sh
    sudo apt update
    sudo apt install busypeople
    ```

3. Open BusyPeople from your applications.

#### Fedora

1. Add the repository:

    ```sh
    sudo curl -fsSL -o /etc/yum.repos.d/busypeople.repo https://packages.busypeople.app/rpm/busypeople.repo
    ```

2. Install the app:

    ```sh
    sudo dnf install BusyPeople
    ```

    The first time, `dnf` asks whether to import our key. Its fingerprint must be `704F 9F52 8724 A6DC EF9E 1635 D7BD 9652 A5F8 29CE`.

3. Open BusyPeople from your applications.

#### Another system

Take the AppImage, one file to run without installing it, which updates itself: [for Intel and AMD](https://github.com/busypeopleapp/desktop/releases/download/updates/BusyPeople-linux-amd64.AppImage), or [for ARM](https://github.com/busypeopleapp/desktop/releases/download/updates/BusyPeople-linux-arm64.AppImage). In a terminal, go into the folder of the download, allow the file to run, then start it. On ARM, its name has `arm64` in place of `amd64`:

```sh
chmod +x BusyPeople-linux-amd64.AppImage
./BusyPeople-linux-amd64.AppImage
```

## Add your workspace

You sign in through your usual browser, with the method you already use there: password, passkey, or the account of your organization. The app never asks for your password.

1. Open BusyPeople. The first time, it shows **Sign in**.
2. In **Workspace address**, type the address of your workspace, such as `acme.example.com`.
3. Click **Continue in the browser**. Your browser opens your workspace.
4. If you aren't signed in there, [sign in as usual](../../start/sign-in/).
5. On the page **Sign in a BusyPeople app**, click **Open BusyPeople**. If the browser asks whether it can open the app, accept.

The app opens your workspace.

**You have another workspace?** Click **+** (**Add a workspace**) in the column on the left of the window, and do the same. Your workspaces stay in this column: click one to go to it.

## Get the next versions

The app looks for a new version when it starts, then every six hours, and downloads it by itself. While it is in beta, you first have to ask for the betas:

1. Click the icon of BusyPeople in the menu bar (macOS) or the system tray (Windows and Linux).
2. Tick **Receive beta updates**. The app looks for a new version at once.
3. When one is ready, the same menu shows **Restart to update to…**, with its number. Click it: the app closes, and opens again up to date.

To look for a new version yourself, click **Check for updates…** in this menu.

**With Homebrew,** the app updates itself in the same way. This command updates it too, when Homebrew has a newer version than yours:

```sh
brew upgrade --cask busypeopleapp/tap/desktop
```

After it, [allow the app again](#with-homebrew) with the `xattr` command.

> [!NOTE]
> On Linux, only the AppImage updates itself. Installed with `apt` or `dnf`, the menu has none of this: the app is updated with your system. For the app alone, run `sudo apt update`, then `sudo apt install --only-upgrade busypeople`, or, on Fedora, `sudo dnf upgrade BusyPeople`. You installed a `.deb` or a `.rpm` that you downloaded? [Add the repository](#linux) to get the next versions.

## Check a download

Each file of a release has an **attestation**: a proof that it was built from the code of the app, by our repository on GitHub. The [GitHub CLI](https://cli.github.com), another program to install, checks it. Sign in to GitHub once with `gh auth login`, then, in the folder of the download, with the name of your file:

```sh
gh attestation verify BusyPeople.dmg --repo busypeopleapp/desktop
```

An error means that you must not use the file: delete it, and [download it again](#install-it).

## Go further

- **To quit the app,** choose **Quit BusyPeople** in the menu of its icon. Closing the window only hides it.
- **To open it with your computer,** tick **Open at login** in the same menu.
- **To sign out of a workspace,** click **Manage workspaces** at the bottom of the column on the left, then **Sign out** next to it. **Remove** then takes it out of the app. The workspace itself doesn't change.
- **To go from one workspace to another with the keyboard,** press `⌘` and its number on macOS, `Ctrl` and its number on Windows and Linux: `1` for the first in the column, up to `9`.
- **To arrange your workspaces,** click **Manage workspaces**. You can change their order, their initials and their color there and, with several workspaces, choose next to **At startup** the one that opens first.
- **Links to your workspace** can open in the app rather than in the browser: see [Choose the look, the language and the time zone](../../account/look-and-language/#go-further).
- **To see the open source packages that the app and your server are made with,** and their licenses, click **Settings**, then **Licenses**. On macOS, **Third-party licenses** in the **Help** menu opens the same page, or a text file with the licenses of the app when you aren't signed in.

## Remove it

First sign out of each workspace, in **Manage workspaces**, then quit the app.

- **macOS:** drag BusyPeople from the Applications folder to the Trash.
- **macOS, with Homebrew:** run `brew uninstall --cask busypeopleapp/tap/desktop`.
- **Windows:** uninstall BusyPeople in the settings of Windows, with your other apps.
- **Ubuntu and Debian:** run `sudo apt remove busypeople`.
- **Fedora:** run `sudo dnf remove BusyPeople`.
- **Linux, with the AppImage:** delete the file.

## It doesn't work

| You see                                                            | Why, and what to do                                                                                        |
| ------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------- |
| macOS says that it can't open BusyPeople                           | The app isn't notarized yet: [allow it once](#macos).                                                      |
| **No workspace at this address.**                                  | Check the address. It is the one of your workspace, not `admin.` or the domain alone.                      |
| Nothing happens after the browser                                  | In the browser, click **Open BusyPeople again**. Or, in the app, click **Open the browser again**.         |
| **The sign-in was refused or took too long.**                      | Start again from the app.                                                                                  |
| **Couldn't check for updates**                                     | Tick **Receive beta updates** if it isn't: there are only betas for now. Otherwise, check your connection. |
| The menu has no **Receive beta updates**                           | You installed the app with `apt` or `dnf`: [it is updated with your system](#get-the-next-versions).       |
| **This workspace needs a newer version of BusyPeople.**            | [Get the new version](#get-the-next-versions).                                                             |
| **BusyPeople can't use your camera**, or your microphone, on macOS | Click **Open System Settings**, turn on BusyPeople, then try again.                                        |
| **BusyPeople can't share your screen**, on macOS                   | Click **Open System Settings**, turn on BusyPeople, then quit the app and open it again.                   |

Another problem? [Report it on GitHub](https://github.com/busypeopleapp/desktop/issues/new), with a GitHub account. On macOS, **Report a problem…** in the **Help** menu opens the same page. It is public: write nothing private there.

## Where to go next

- [A tour of the screen](../../start/tour/)
- [The other apps](../overview/)
