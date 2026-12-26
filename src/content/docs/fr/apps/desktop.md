---
title: Application pour ordinateur
description: Installer la bêta de BusyPeople sur macOS, Windows ou Linux, ajouter vos espaces de travail, et recevoir les versions suivantes.
translationOf: 'bb641444b7b0'
---

L’application pour ordinateur montre BusyPeople dans sa propre fenêtre, hors de votre navigateur, avec tous vos espaces de travail côte à côte. Elle reste dans la barre des menus (macOS) ou la zone de notification (Windows et Linux) quand vous fermez sa fenêtre.

> [!NOTE]
> L’application est en **bêta** : vous pouvez l’installer et l’utiliser tous les jours, mais elle n’est pas encore terminée, et vous pouvez rencontrer des problèmes. L’[application web](../web/) reste disponible, avec le même compte.

## Avant de commencer

- **L’adresse de votre espace de travail**, par exemple `acme.example.com` : voyez [comment la trouver](../../start/workspaces/#trouver-votre-adresse).
- **Un ordinateur qui convient :**

| Votre ordinateur | Ce qu’il faut                                                                             |
| ---------------- | ----------------------------------------------------------------------------------------- |
| Mac              | macOS 13 ou plus récent, puce Intel ou Apple                                              |
| Windows          | Windows 10 ou plus récent, processeur Intel ou AMD (64 bits) ; pas sur ARM pour l’instant |
| Linux            | Un processeur Intel, AMD ou ARM (64 bits)                                                 |

## L’installer

| Votre ordinateur | Comment installer l’application                                              |
| ---------------- | ---------------------------------------------------------------------------- |
| Mac              | [Avec Homebrew](#avec-homebrew), ou [avec un téléchargement](#sans-homebrew) |
| Windows          | [Avec l’installateur](#windows)                                              |
| Ubuntu, Debian   | [Avec `apt`](#ubuntu-et-debian)                                              |
| Fedora           | [Avec `dnf`](#fedora)                                                        |
| Un autre Linux   | [Avec l’AppImage](#un-autre-système)                                         |

Les liens de téléchargement de cette page donnent toujours la dernière version. Les plus anciennes sont sur la [page des versions](https://github.com/busypeopleapp/desktop/releases), en anglais, sous **Assets**.

### macOS

L’application n’est pas encore notariée par Apple : macOS la bloque donc jusqu’à ce que vous l’autorisiez.

#### Avec Homebrew

1. Avec [Homebrew](https://brew.sh), installez l’application depuis le terminal :

    ```sh
    brew install --cask busypeopleapp/tap/desktop
    ```

    Vous aviez installé l’application avec le `.dmg` ? Quittez-la, puis ajoutez `--force` à cette commande. Vos espaces de travail restent.

2. Autorisez-la, en retirant la marque que macOS met sur les fichiers téléchargés :

    ```sh
    xattr -dr com.apple.quarantine /Applications/BusyPeople.app
    ```

3. Ouvrez BusyPeople depuis vos applications.

#### Sans Homebrew

1. Téléchargez [BusyPeople pour macOS](https://github.com/busypeopleapp/desktop/releases/download/updates/BusyPeople.dmg).
2. Ouvrez `BusyPeople.dmg`, et faites glisser BusyPeople dans **Applications**.
3. Ouvrez BusyPeople depuis vos applications. macOS dit qu’il ne peut pas l’ouvrir : fermez le message.
4. Ouvrez **Réglages Système**, puis **Confidentialité et sécurité**, et cliquez sur **Ouvrir quand même** à côté de BusyPeople.

> [!WARNING]
> Ces deux façons passent outre une vérification de macOS. Ne le faites qu’avec l’application installée par Homebrew, qui compare le fichier à sa somme de contrôle, ou avec un fichier des liens de cette page. Pour être sûr de ce fichier, [vérifiez d’abord votre téléchargement](#vérifier-un-téléchargement).

### Windows

1. Téléchargez [BusyPeople pour Windows](https://github.com/busypeopleapp/desktop/releases/download/updates/BusyPeople-setup.exe).
2. Ouvrez `BusyPeople-setup.exe`, et suivez l’installateur, qui est en anglais. Il installe l’application pour vous seulement, donc sans administrateur.
3. Ouvrez BusyPeople depuis le menu Démarrer ou le bureau.

L’installateur est signé par BusyPeople. SmartScreen, la protection de Windows, peut quand même vous avertir, car il connaît mal un programme récent. [Vérifiez votre téléchargement](#vérifier-un-téléchargement) avant de continuer.

### Linux

Sur Ubuntu, Debian et Fedora, vous ajoutez notre **dépôt** une fois : l’adresse où votre système trouve l’application et ses nouvelles versions. L’application est ensuite mise à jour avec tout le reste. C’est le même dépôt que celui de [`bp`](../../cli/install/) : si vous l’avez déjà, passez à l’étape 2.

#### Ubuntu et Debian

Pour Ubuntu 24.04, Debian 13, ou plus récent.

1. Ajoutez le dépôt, et la clé qui permet à votre système de vérifier que les paquets viennent de nous :

    ```sh
    sudo install -d /etc/apt/keyrings
    sudo curl -fsSL -o /etc/apt/keyrings/busypeople.asc https://packages.busypeople.app/busypeople.asc
    sudo curl -fsSL -o /etc/apt/sources.list.d/busypeople.sources https://packages.busypeople.app/deb/busypeople.sources
    ```

    `curl` est introuvable ? Installez-le avec `sudo apt install curl`, puis recommencez.

2. Installez l’application :

    ```sh
    sudo apt update
    sudo apt install busypeople
    ```

3. Ouvrez BusyPeople depuis vos applications.

#### Fedora

1. Ajoutez le dépôt :

    ```sh
    sudo curl -fsSL -o /etc/yum.repos.d/busypeople.repo https://packages.busypeople.app/rpm/busypeople.repo
    ```

2. Installez l’application :

    ```sh
    sudo dnf install BusyPeople
    ```

    La première fois, `dnf` demande s’il faut importer notre clé. Son empreinte doit être `704F 9F52 8724 A6DC EF9E 1635 D7BD 9652 A5F8 29CE`.

3. Ouvrez BusyPeople depuis vos applications.

#### Un autre système

Prenez l’AppImage, un seul fichier à lancer sans l’installer, qui se met à jour lui-même : [pour Intel et AMD](https://github.com/busypeopleapp/desktop/releases/download/updates/BusyPeople-linux-amd64.AppImage), ou [pour ARM](https://github.com/busypeopleapp/desktop/releases/download/updates/BusyPeople-linux-arm64.AppImage). Dans un terminal, entrez dans le dossier du téléchargement, autorisez le fichier à se lancer, puis démarrez-le. Sur ARM, son nom a `arm64` à la place de `amd64` :

```sh
chmod +x BusyPeople-linux-amd64.AppImage
./BusyPeople-linux-amd64.AppImage
```

## Ajouter votre espace de travail

Vous vous connectez par votre navigateur habituel, de la façon que vous y utilisez déjà : mot de passe, clé d’accès, ou compte de votre organisation. L’application ne vous demande jamais votre mot de passe.

1. Ouvrez BusyPeople. La première fois, l’application montre **Se connecter**.
2. Dans **Adresse de l’espace de travail**, tapez l’adresse du vôtre, par exemple `acme.example.com`.
3. Cliquez sur **Continuer dans le navigateur**. Votre navigateur ouvre votre espace de travail.
4. Si vous n’y êtes pas connecté, [connectez-vous comme d’habitude](../../start/sign-in/).
5. Sur la page **Connecter une application BusyPeople**, cliquez sur **Ouvrir BusyPeople**. Si le navigateur demande s’il peut ouvrir l’application, acceptez.

L’application ouvre votre espace de travail.

**Vous avez un autre espace de travail ?** Cliquez sur **+** (**Ajouter un espace de travail**) dans la colonne à gauche de la fenêtre, et faites de même. Vos espaces de travail restent dans cette colonne : cliquez sur l’un d’eux pour y aller.

## Recevoir les versions suivantes

L’application cherche une nouvelle version quand elle démarre, puis toutes les six heures, et la télécharge seule. Tant qu’elle est en bêta, demandez d’abord à recevoir les bêtas :

1. Cliquez sur l’icône de BusyPeople dans la barre des menus (macOS) ou la zone de notification (Windows et Linux).
2. Cochez **Recevoir les mises à jour bêta**. L’application cherche tout de suite une nouvelle version.
3. Quand il y en a une de prête, le même menu montre **Redémarrer pour passer à la version…**, avec son numéro. Cliquez dessus : l’application se ferme, puis se rouvre à jour.

Pour chercher vous-même une nouvelle version, cliquez sur **Rechercher des mises à jour…** dans ce menu.

**Avec Homebrew,** l’application se met à jour seule de la même façon. Cette commande la met à jour aussi, quand Homebrew a une version plus récente que la vôtre :

```sh
brew upgrade --cask busypeopleapp/tap/desktop
```

Ensuite, [autorisez de nouveau l’application](#avec-homebrew) avec la commande `xattr`.

> [!NOTE]
> Sur Linux, l’AppImage est la seule à se mettre à jour elle-même. Installée avec `apt` ou `dnf`, l’application n’a rien de tout cela dans son menu : elle est mise à jour avec votre système. Pour l’application seule, lancez `sudo apt update`, puis `sudo apt install --only-upgrade busypeople`, ou, sur Fedora, `sudo dnf upgrade BusyPeople`. Vous aviez installé un `.deb` ou un `.rpm` téléchargé ? [Ajoutez le dépôt](#linux) pour recevoir les versions suivantes.

## Vérifier un téléchargement

Chaque fichier d’une version a une **attestation** : une preuve qu’il a été fabriqué à partir du code de l’application, par notre dépôt sur GitHub. La [CLI de GitHub](https://cli.github.com), un autre programme à installer, la vérifie. Connectez-vous à GitHub une fois avec `gh auth login`, puis, dans le dossier du téléchargement, avec le nom de votre fichier :

```sh
gh attestation verify BusyPeople.dmg --repo busypeopleapp/desktop
```

Une erreur veut dire qu’il ne faut pas utiliser le fichier : supprimez-le, et [téléchargez-le de nouveau](#linstaller).

## Aller plus loin

- **Pour quitter l’application,** choisissez **Quitter BusyPeople** dans le menu de son icône. Fermer la fenêtre ne fait que la cacher.
- **Pour l’ouvrir avec votre ordinateur,** cochez **Ouvrir à l’ouverture de session** dans le même menu.
- **Pour vous déconnecter d’un espace de travail,** cliquez sur **Gérer les espaces de travail** en bas de la colonne de gauche, puis sur **Se déconnecter** à côté de lui. **Retirer** l’enlève ensuite de l’application. L’espace de travail lui-même ne change pas.
- **Pour passer d’un espace de travail à l’autre au clavier,** appuyez sur `⌘` et son numéro sur macOS, sur `Ctrl` et son numéro sur Windows et Linux : `1` pour le premier de la colonne, jusqu’à `9`.
- **Pour organiser vos espaces de travail,** cliquez sur **Gérer les espaces de travail**. Vous pouvez y changer leur ordre, leurs initiales et leur couleur et, si vous en avez plusieurs, choisir à côté de **À l’ouverture** celui qui s’ouvre en premier.
- **Les liens vers votre espace de travail** peuvent s’ouvrir dans l’application plutôt que dans le navigateur : voyez [Choisir l’apparence, la langue et le fuseau horaire](../../account/look-and-language/#aller-plus-loin).
- **Pour voir les paquets open source dont sont faits l’application et votre serveur,** et leurs licences, cliquez sur **Paramètres**, puis sur **Licences**. Sur macOS, **Licences tierces** dans le menu **Aide** ouvre la même page, ou un fichier texte avec les licences de l’application quand vous n’êtes pas connecté.

## L’enlever

Déconnectez-vous d’abord de chaque espace de travail, dans **Gérer les espaces de travail**, puis quittez l’application.

- **macOS :** faites glisser BusyPeople du dossier Applications vers la corbeille.
- **macOS, avec Homebrew :** lancez `brew uninstall --cask busypeopleapp/tap/desktop`.
- **Windows :** désinstallez BusyPeople dans les paramètres de Windows, avec vos autres applications.
- **Ubuntu et Debian :** lancez `sudo apt remove busypeople`.
- **Fedora :** lancez `sudo dnf remove BusyPeople`.
- **Linux, avec l’AppImage :** supprimez le fichier.

## Ça ne marche pas

| Vous voyez                                                                  | Pourquoi, et que faire                                                                                                                   |
| --------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| macOS dit qu’il ne peut pas ouvrir BusyPeople                               | L’application n’est pas encore notariée : [autorisez-la une fois](#macos).                                                               |
| **Aucun espace de travail à cette adresse.**                                | Vérifiez l’adresse. C’est celle de votre espace de travail, pas `admin.` ni le domaine seul.                                             |
| Rien ne se passe après le navigateur                                        | Dans le navigateur, cliquez sur **Ouvrir BusyPeople à nouveau**. Ou, dans l’application, sur **Rouvrir le navigateur**.                  |
| **La connexion a été refusée ou a pris trop de temps.**                     | Recommencez depuis l’application.                                                                                                        |
| **Impossible de rechercher des mises à jour**                               | Cochez **Recevoir les mises à jour bêta** si ce n’est pas fait : il n’y a que des bêtas pour l’instant. Sinon, vérifiez votre connexion. |
| Le menu n’a pas **Recevoir les mises à jour bêta**                          | Vous avez installé l’application avec `apt` ou `dnf` : [elle est mise à jour avec votre système](#recevoir-les-versions-suivantes).      |
| **Cet espace de travail demande une version plus récente de BusyPeople.**   | [Installez la nouvelle version](#recevoir-les-versions-suivantes).                                                                       |
| **BusyPeople ne peut pas utiliser votre caméra**, ou votre micro, sur macOS | Cliquez sur **Ouvrir Réglages Système**, activez BusyPeople, puis réessayez.                                                             |
| **BusyPeople ne peut pas partager votre écran**, sur macOS                  | Cliquez sur **Ouvrir Réglages Système**, activez BusyPeople, puis quittez l’application et rouvrez-la.                                   |

Un autre problème ? [Signalez-le sur GitHub](https://github.com/busypeopleapp/desktop/issues/new), avec un compte GitHub. Sur macOS, **Signaler un problème…** dans le menu **Aide** ouvre la même page. Elle est publique : n’y écrivez rien de privé.

## Et ensuite ?

- [Le tour de l’écran](../../start/tour/)
- [Les autres applications](../overview/)
