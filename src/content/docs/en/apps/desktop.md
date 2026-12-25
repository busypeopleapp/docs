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

| Your computer | What it needs                                                                  | The file to download                                  |
| ------------- | ------------------------------------------------------------------------------ | ----------------------------------------------------- |
| Mac           | macOS 13 or later, Intel or Apple silicon                                      | The one ending in `.dmg`                              |
| Windows       | Windows 10 or later, on an Intel or AMD processor (64-bit); not on ARM for now | The one ending in `-setup.exe`                        |
| Linux         | An Intel, AMD or ARM processor (64-bit)                                        | An `.AppImage`, `.deb` or `.rpm`: see [Linux](#linux) |

Every file is on the [releases page](https://github.com/busypeopleapp/desktop/releases). Take the newest release whose name starts with "BusyPeople", and open **Assets** under it. The release named "Updates" is for the app itself: there is nothing to install in it.

## Install it

### macOS

The app isn't notarized by Apple yet, so macOS blocks it the first time. You allow it once.

1. Open the `.dmg` file, and drag BusyPeople to **Applications**.
2. Open BusyPeople from your applications. macOS says that it can't open it: close the message.
3. Open **System Settings**, then **Privacy & Security**, and click **Open Anyway** next to BusyPeople.

You prefer the terminal? In place of steps 2 and 3, this command removes the mark that macOS puts on downloaded files:

```sh
xattr -dr com.apple.quarantine /Applications/BusyPeople.app
```

> [!WARNING]
> Both ways skip a check of macOS. Do it only with a file from the [releases page](https://github.com/busypeopleapp/desktop/releases). To be sure of it, [check your download](#check-a-download) first.

### Windows

1. Open the file ending in `-setup.exe`.
2. Follow the installer. It installs the app for you only, so it doesn't need an administrator.
3. Open BusyPeople from the Start menu or the desktop.

The installer is signed by BusyPeople. SmartScreen, the protection of Windows, can still warn you, because it doesn't know a new program well. [Check your download](#check-a-download) before you go ahead.

### Linux

Choose the file for your system. Its name also says the processor: `amd64` or `x86_64` for Intel and AMD, `arm64` or `aarch64` for ARM.

| File        | For                               | New versions                      |
| ----------- | --------------------------------- | --------------------------------- |
| `.AppImage` | One file to run, not installed    | The app updates itself            |
| `.deb`      | Ubuntu 24.04, Debian 13, or later | You download and install each one |
| `.rpm`      | Fedora                            | You download and install each one |

In a terminal, go into the folder of the download, then run the commands for your file, with its own name in place of the one here.

For the AppImage, allow the file to run, then start it:

```sh
chmod +x BusyPeople-linux-amd64.AppImage
./BusyPeople-linux-amd64.AppImage
```

For the `.deb`:

```sh
sudo apt install ./BusyPeople-1.2.3-linux-amd64.deb
```

For the `.rpm`:

```sh
sudo dnf install ./BusyPeople-1.2.3-linux-x86_64.rpm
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

> [!NOTE]
> On Linux, only the AppImage updates itself. With the `.deb` or the `.rpm`, the menu has none of this: download the new file from the [releases page](https://github.com/busypeopleapp/desktop/releases), and install it over the old one.

## Check a download

Each file of a release has an **attestation**: a proof that it was built from the code of the app, by our repository on GitHub. The [GitHub CLI](https://cli.github.com), another program to install, checks it. Sign in to GitHub once with `gh auth login`, then, in the folder of the download, with the name of your file:

```sh
gh attestation verify BusyPeople-1.2.3.dmg --repo busypeopleapp/desktop
```

An error means that you must not use the file: delete it, and download it again from the releases page.

## Go further

- **To quit the app,** choose **Quit BusyPeople** in the menu of its icon. Closing the window only hides it.
- **To open it with your computer,** tick **Open at login** in the same menu.
- **To sign out of a workspace,** click **Manage workspaces** at the bottom of the column on the left, then **Sign out** next to it. **Remove** then takes it out of the app. The workspace itself doesn't change.
- **To go from one workspace to another with the keyboard,** press `⌘` and its number on macOS, `Ctrl` and its number on Windows and Linux: `1` for the first in the column, up to `9`.
- **To arrange your workspaces,** click **Manage workspaces**. You can change their order, their initials and their color there and, with several workspaces, choose next to **At startup** the one that opens first.
- **Links to your workspace** can open in the app rather than in the browser: see [Choose the look, the language and the time zone](../../account/look-and-language/#go-further).

## Remove it

First sign out of each workspace, in **Manage workspaces**, then quit the app.

- **macOS:** drag BusyPeople from the Applications folder to the Trash.
- **Windows:** uninstall BusyPeople in the settings of Windows, with your other apps.
- **Linux, with the `.deb`:** run `sudo apt remove busypeople`.
- **Linux, with the `.rpm`:** run `sudo dnf remove BusyPeople`.
- **Linux, with the AppImage:** delete the file.

## It doesn't work

| You see                                                            | Why, and what to do                                                                                        |
| ------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------- |
| macOS says that it can't open BusyPeople                           | The app isn't notarized yet: [allow it once](#macos).                                                      |
| **No workspace at this address.**                                  | Check the address. It is the one of your workspace, not `admin.` or the domain alone.                      |
| Nothing happens after the browser                                  | In the browser, click **Open BusyPeople again**. Or, in the app, click **Open the browser again**.         |
| **The sign-in was refused or took too long.**                      | Start again from the app.                                                                                  |
| **Couldn't check for updates**                                     | Tick **Receive beta updates** if it isn't: there are only betas for now. Otherwise, check your connection. |
| The menu has no **Receive beta updates**                           | You installed the `.deb` or the `.rpm`: [install the new version yourself](#get-the-next-versions).        |
| **This workspace needs a newer version of BusyPeople.**            | [Get the new version](#get-the-next-versions).                                                             |
| **BusyPeople can't use your camera**, or your microphone, on macOS | Click **Open System Settings**, turn on BusyPeople, then try again.                                        |
| **BusyPeople can't share your screen**, on macOS                   | Click **Open System Settings**, turn on BusyPeople, then quit the app and open it again.                   |

Another problem? [Report it on GitHub](https://github.com/busypeopleapp/desktop/issues/new), with a GitHub account. On macOS, **Report a problem…** in the **Help** menu opens the same page. It is public: write nothing private there.

## Where to go next

- [A tour of the screen](../../start/tour/)
- [The other apps](../overview/)
