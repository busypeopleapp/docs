---
title: Installer bp
description: Installer bp sur Linux, Windows ou macOS, le garder à jour, et laisser la touche Tab finir vos commandes.
sidebar: { order: 2 }
translationOf: '79c12b970c16'
---

Un **terminal** est la fenêtre où l’on tape des commandes : voyez [ce qu’est une ligne de commande](../what-is-bp/#quest-ce-quune-ligne-de-commande-). La façon d’installer `bp` dépend de votre ordinateur :

| Votre ordinateur | Que faire                                                                             |
| ---------------- | ------------------------------------------------------------------------------------- |
| Debian ou Ubuntu | [Ajouter notre dépôt, puis installer avec `apt`](#debian-et-ubuntu)                   |
| Fedora           | [Ajouter notre dépôt, puis installer avec `dnf`](#fedora)                             |
| Windows          | [Télécharger un zip, et ranger `bp.exe` dans un dossier où Windows regarde](#windows) |
| macOS            | [Installer avec Homebrew](#macos), ou télécharger une archive                         |
| Un autre Linux   | [Le compiler depuis ses sources](#le-compiler-depuis-ses-sources)                     |

Sur Linux et macOS, `sudo` lance une commande en tant qu’administrateur de l’ordinateur : il demande votre mot de passe, et vous devez avoir le droit de l’utiliser.

## Debian et Ubuntu

Un **dépôt** est une adresse où votre système trouve des programmes et leurs nouvelles versions. Une fois le nôtre ajouté, `bp` est mis à jour avec tout le reste. Il est testé sur Debian stable, et sur Ubuntu 22.04 et 24.04.

1. Ajoutez le dépôt, et la clé qui permet à votre système de vérifier que les paquets viennent de nous :

    ```sh
    sudo install -d /etc/apt/keyrings
    sudo curl -fsSL -o /etc/apt/keyrings/busypeople.asc https://packages.busypeople.app/busypeople.asc
    sudo curl -fsSL -o /etc/apt/sources.list.d/busypeople.sources https://packages.busypeople.app/deb/busypeople.sources
    ```

    `curl` est introuvable ? Installez-le avec `sudo apt install curl`, puis recommencez.

2. Installez `bp` :

    ```sh
    sudo apt update
    sudo apt install bp
    ```

3. Vérifiez qu’il répond en donnant sa version :

    ```sh
    bp version
    ```

**Pour le mettre à jour,** mettez à jour votre système comme d’habitude. Pour `bp` seul : `sudo apt update`, puis `sudo apt install --only-upgrade bp`.

**Pour l’enlever,** [déconnectez-vous d’abord](#enlever-bp), puis :

```sh
sudo apt remove bp
sudo rm /etc/apt/sources.list.d/busypeople.sources /etc/apt/keyrings/busypeople.asc
```

## Fedora

Comme sur Debian et Ubuntu, vous ajoutez notre dépôt une fois, et `bp` est ensuite mis à jour avec tout le reste.

1. Ajoutez le dépôt :

    ```sh
    sudo curl -fsSL -o /etc/yum.repos.d/busypeople.repo https://packages.busypeople.app/rpm/busypeople.repo
    ```

2. Installez `bp` :

    ```sh
    sudo dnf install bp
    ```

    La première fois, `dnf` demande s’il faut importer notre clé. Son empreinte doit être `704F 9F52 8724 A6DC EF9E 1635 D7BD 9652 A5F8 29CE`.

3. Vérifiez qu’il répond en donnant sa version :

    ```sh
    bp version
    ```

**Pour le mettre à jour,** mettez à jour votre système comme d’habitude. Pour `bp` seul : `sudo dnf upgrade bp`.

**Pour l’enlever,** [déconnectez-vous d’abord](#enlever-bp), puis :

```sh
sudo dnf remove bp
sudo rm /etc/yum.repos.d/busypeople.repo
```

## Windows

1. Téléchargez le zip de votre processeur : [Intel ou AMD](https://github.com/busypeopleapp/cli/releases/latest/download/bp_windows_amd64.zip), ou [ARM](https://github.com/busypeopleapp/cli/releases/latest/download/bp_windows_arm64.zip). Ces liens donnent toujours la dernière version.
2. Extrayez le zip, et rangez `bp.exe` dans un dossier que vous garderez. Celui-ci convient bien, et cette commande le crée dans PowerShell :

    ```powershell
    mkdir "$env:LOCALAPPDATA\Programs\bp"
    ```

3. Ajoutez ce dossier à votre **PATH**, la liste des dossiers où Windows cherche les programmes que vous tapez. Ouvrez le menu Démarrer, tapez `variables d’environnement`, et ouvrez **Modifier les variables d’environnement pour votre compte**. Choisissez **Path**, puis **Modifier**, puis **Nouveau**, et tapez :

    ```text
    %LOCALAPPDATA%\Programs\bp
    ```

4. Validez avec **OK** dans chaque fenêtre, ouvrez un nouveau terminal, et vérifiez que `bp` répond en donnant sa version :

    ```powershell
    bp version
    ```

`bp.exe` est signé par BusyPeople. SmartScreen, la protection de Windows, peut quand même vous avertir, car il connaît mal un programme récent. [Vérifiez votre téléchargement](#vérifier-un-téléchargement) avant de continuer.

**Pour le mettre à jour,** téléchargez de nouveau le zip avec le même lien, et remplacez `bp.exe` par le nouveau.

**Pour l’enlever,** [déconnectez-vous d’abord](#enlever-bp), puis supprimez le dossier, et sa ligne dans **Path**.

## macOS

Avec [Homebrew](https://brew.sh), une seule commande installe `bp`, son manuel et sa complétion :

```sh
brew install busypeopleapp/tap/bp
```

Vérifiez qu’il répond en donnant sa version :

```sh
bp version
```

**Pour le mettre à jour,** lancez `brew upgrade busypeopleapp/tap/bp`.

**Pour l’enlever,** [déconnectez-vous d’abord](#enlever-bp), puis lancez `brew uninstall busypeopleapp/tap/bp`.

### Sans Homebrew

`bp` n’est pas signé par Apple : macOS le bloque donc quand un navigateur l’a téléchargé. Vous vérifiez vous-même que le fichier vient de nous, puis vous l’autorisez.

1. Téléchargez l’archive de votre Mac : [puce Apple](https://github.com/busypeopleapp/cli/releases/latest/download/bp_darwin_arm64.tar.gz) (M1 et suivantes), ou [Intel](https://github.com/busypeopleapp/cli/releases/latest/download/bp_darwin_amd64.tar.gz). Ces liens donnent toujours la dernière version.
2. [Vérifiez votre téléchargement](#vérifier-un-téléchargement). N’allez pas plus loin si la vérification échoue.
3. Dans le terminal, entrez dans le dossier du téléchargement, et sortez `bp` de l’archive. Sur Intel, son nom a `amd64` à la place de `arm64` :

    ```sh
    cd ~/Downloads
    tar -xzf bp_darwin_arm64.tar.gz bp
    ```

4. Autorisez-le :

    ```sh
    xattr -d com.apple.quarantine ./bp
    ```

    « No such xattr » ? macOS ne le bloquait pas : continuez.

5. Rangez-le dans un dossier où le terminal cherche les programmes :

    ```sh
    sudo mkdir -p /usr/local/bin
    sudo mv bp /usr/local/bin/
    ```

6. Vérifiez qu’il répond en donnant sa version :

    ```sh
    bp version
    ```

**Pour le mettre à jour,** recommencez : les liens donnent la nouvelle version, qui remplace l’ancienne.

**Pour l’enlever,** [déconnectez-vous d’abord](#enlever-bp), puis lancez `sudo rm /usr/local/bin/bp`.

## Vérifier un téléchargement

Pour Windows, et pour macOS sans Homebrew. Homebrew, Debian, Ubuntu et Fedora vérifient eux-mêmes ce qu’ils installent.

Chaque fichier d’une version a une **attestation** : la preuve qu’il a été fabriqué à partir du code de `bp`, par notre dépôt de code sur GitHub. La [ligne de commande de GitHub](https://cli.github.com), un autre programme à installer, la vérifie. Connectez-vous une fois à GitHub avec `gh auth login`, puis, dans le dossier du téléchargement, avec le nom de votre fichier :

```sh
gh attestation verify bp_darwin_arm64.tar.gz --repo busypeopleapp/cli
```

Une erreur veut dire qu’il ne faut pas utiliser le fichier : supprimez-le, et téléchargez-le de nouveau.

Sans la ligne de commande de GitHub, vous pouvez vérifier la signature de `checksums.txt` avec `gpg` : le [README de `bp`](https://github.com/busypeopleapp/cli#install), en anglais, donne les commandes.

## Le compiler depuis ses sources

Pour un autre système, ou pour lire le code avant de le lancer. Il vous faut [Git](https://git-scm.com), make, et [Go](https://go.dev/doc/install), le langage dans lequel `bp` est écrit.

1. Récupérez le code de la dernière version, et entrez dans son dossier :

    ```sh
    git clone --branch main https://github.com/busypeopleapp/cli.git
    cd cli
    ```

2. Compilez `bp` et installez-le :

    ```sh
    make install
    ```

3. Vérifiez qu’il répond en donnant sa version :

    ```sh
    bp version
    ```

**Pour le mettre à jour,** lancez `git pull` dans le dossier, puis de nouveau `make install`.

**Pour l’enlever,** [déconnectez-vous d’abord](#enlever-bp), puis lancez `rm "$(which bp)"`, et supprimez le dossier du code.

## Laisser Tab finir vos commandes

La **complétion**, c’est quand vous tapez le début d’un mot, appuyez sur Tab, et que le terminal écrit la suite. Avec `bp`, elle connaît les commandes, leurs options, et ce que contient votre espace de travail : projets, tâches, personnes. C’est le meilleur moyen de découvrir ce que vous pouvez taper.

Votre **shell** est le programme qui lit ce que vous tapez dans le terminal : en général zsh sur macOS, bash sur Linux, PowerShell sur Windows.

Homebrew et les paquets pour Debian, Ubuntu et Fedora installent la complétion de bash, zsh et fish. Il ne vous reste peut-être rien à faire :

| Shell      | Avec un paquet                                                                      |
| ---------- | ----------------------------------------------------------------------------------- |
| bash, fish | Rien à faire. Pour bash, il faut aussi le paquet `bash-completion` de votre système |
| zsh        | Rien à faire sur Fedora. Sur Debian et Ubuntu, suivez le tableau ci-dessous         |
| PowerShell | Suivez le tableau ci-dessous                                                        |

Avec Homebrew, elle marche une fois que [votre shell charge la complétion de Homebrew](https://docs.brew.sh/Shell-Completion), en anglais.

Si vous avez installé `bp` autrement, mettez-la en place vous-même :

| Shell          | Que faire                                                                                                                                       |
| -------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| zsh            | Ajoutez `source <(bp completion zsh)` à `~/.zshrc`, après `compinit`                                                                            |
| zsh, oh-my-zsh | Lancez `mkdir -p $ZSH_CUSTOM/plugins/bp && bp completion zsh > $ZSH_CUSTOM/plugins/bp/_bp`, puis ajoutez `bp` à `plugins=(...)` dans `~/.zshrc` |
| bash           | Ajoutez `eval "$(bp completion bash)"` à `~/.bashrc`                                                                                            |
| fish           | Lancez `bp completion fish > ~/.config/fish/completions/bp.fish`                                                                                |
| PowerShell     | Lancez `bp completion pwsh > bp.ps1`, puis ajoutez `. chemin/vers/bp.ps1` à `$PROFILE`                                                          |

Ouvrez un nouveau terminal, tapez `bp ta`, et appuyez sur Tab : vous obtenez `bp tasks`.

## Tout vérifier

```sh
bp doctor
```

`bp doctor` examine votre installation : dossier, sessions, serveurs, horloge, complétion, couleurs, images, éditeur. À côté de chaque problème, il dit comment le corriger.

## Aller plus loin

- **Ce que Tab sait de votre espace de travail** est gardé une minute : ce qui vient d’être créé peut mettre ce temps à être proposé.
- **Un bout de nom suffit :** dans zsh, bash et PowerShell, `bp docs show menu`, puis Tab, propose la page « Menu du midi », où qu’elle soit.
- **Le manuel dans le terminal :** Homebrew et les paquets Linux installent aussi des pages de manuel. Tapez `man bp`, ou `man bp-tasks` pour une seule commande.
- **Une nouvelle version** arrive dans Homebrew et les dépôts Linux quelques heures au plus après sa sortie.
- **Processeurs :** chaque version existe pour Intel ou AMD (amd64) et pour ARM (arm64).

## Enlever bp

Avant d’enlever le programme :

1. Déconnectez-vous partout, pour qu’aucune session ne reste ouverte :

    ```sh
    bp auth logout --all
    ```

2. Demandez où `bp` garde ses réglages, puis supprimez ce dossier :

    ```sh
    bp config path
    ```

Enlevez ensuite le programme, selon la façon dont vous l’avez installé : [Debian et Ubuntu](#debian-et-ubuntu), [Fedora](#fedora), [Windows](#windows), [macOS](#macos), ou [depuis ses sources](#le-compiler-depuis-ses-sources).

## Ça ne marche pas

| Vous voyez                                            | Pourquoi, et que faire                                                                                                                                      |
| ----------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **command not found: bp**, juste après l’installation | Ouvrez un nouveau terminal                                                                                                                                  |
| La même chose, sur Windows                            | Le dossier de `bp.exe` n’est pas dans votre **Path** : voyez l’étape 3 de [Windows](#windows)                                                               |
| La même chose, sur macOS                              | `bp` n’est pas dans `/usr/local/bin` : voyez l’étape 5 de [macOS sans Homebrew](#sans-homebrew)                                                             |
| La même chose, compilé depuis ses sources             | Go range les programmes dans le dossier `go/bin` de votre dossier personnel. Ajoutez `export PATH="$PATH:$(go env GOPATH)/bin"` à `~/.zshrc` ou `~/.bashrc` |
| macOS refuse d’ouvrir `bp`                            | Il est encore bloqué : voyez les étapes 2 et 4 de [macOS sans Homebrew](#sans-homebrew)                                                                     |
| Tab ne propose rien dans zsh, sur Debian ou Ubuntu    | zsh ne regarde pas dans le dossier où le paquet range la complétion : [mettez-la en place vous-même](#laisser-tab-finir-vos-commandes)                      |

## Et ensuite ?

- [Se connecter](../sign-in/)
- [Résoudre un problème avec bp](../fix-a-problem/)
