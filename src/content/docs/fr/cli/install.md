---
title: Installer bp
description: Mettre bp sur votre ordinateur, vérifier qu’il fonctionne, et laisser la touche Tab finir vos commandes.
sidebar: { order: 2 }
translationOf: '403e889cf459'
---

> [!NOTE]
> `bp` n’est pas encore sorti. Des paquets pour macOS, Windows et Linux viendront avec la première version. D’ici là, le seul moyen est de le compiler depuis ses sources, qui changent tous les jours.

## Avant de commencer

Il vous faut [Git](https://git-scm.com) et [Go](https://go.dev/doc/install), le langage dans lequel `bp` est écrit.

## Le compiler depuis ses sources

1. Récupérez le code, et entrez dans son dossier :

    ```sh
    git clone --branch next https://github.com/busypeopleapp/cli.git
    cd cli
    ```

2. Compilez `bp` et installez-le :

    ```sh
    go install ./cmd/bp
    ```

3. Vérifiez qu’il répond :

    ```sh
    bp version
    ```

« Command not found » ? Go range les programmes dans le dossier `go/bin` de votre dossier personnel, et votre terminal doit y regarder. Sur macOS et Linux, ajoutez cette ligne à `~/.zshrc` ou `~/.bashrc`, puis ouvrez un nouveau terminal :

```sh
export PATH="$PATH:$(go env GOPATH)/bin"
```

**Pour le mettre à jour,** lancez `git pull` dans le dossier, puis de nouveau `go install ./cmd/bp`.

## Laisser Tab finir vos commandes

La **complétion**, c’est quand vous tapez le début d’un mot, appuyez sur Tab, et que le terminal écrit la suite. Avec `bp`, elle connaît les commandes, leurs options, et ce que contient votre espace de travail : projets, tâches, personnes. C’est le meilleur moyen de découvrir ce que vous pouvez taper.

Votre **shell** est le programme qui lit ce que vous tapez dans le terminal : en général zsh sur macOS, bash sur Linux, PowerShell sur Windows.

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
- **Pour enlever bp,** déconnectez-vous avec `bp auth logout --all`, supprimez le programme (`rm "$(which bp)"` sur macOS et Linux) et le dossier que donnait `bp config path`.

## Et ensuite ?

- [Se connecter](../sign-in/)
- [Résoudre un problème avec bp](../fix-a-problem/)
