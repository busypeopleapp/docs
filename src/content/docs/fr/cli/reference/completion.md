---
# Written by `pnpm commands` from the help of bp: don’t edit it.
title: 'bp completion'
description: 'Afficher le script de complétion d’un shell (bash, zsh, fish, pwsh).'
editUrl: false
sidebar: { order: 38 }
translationOf: '41657c25ec46'
---

Afficher le script de complétion d’un shell (bash, zsh, fish, pwsh).

Affiche le script qui complète les commandes, options et valeurs de bp dans un shell. Pour le charger :

```text
bash  ajoutez « eval "$(bp completion bash)" » à ~/.bashrc
zsh   ajoutez « source <(bp completion zsh) » à ~/.zshrc, après compinit ; avec oh-my-zsh :
      mkdir -p $ZSH_CUSTOM/plugins/bp && bp completion zsh > $ZSH_CUSTOM/plugins/bp/_bp
      puis ajoutez bp à plugins=(...) dans ~/.zshrc
fish  bp completion fish > ~/.config/fish/completions/bp.fish
pwsh  bp completion pwsh > bp.ps1, puis ajoutez « . chemin/vers/bp.ps1 » à $PROFILE
```

Les valeurs se complètent par leur début, ou par une partie de leur nom
quand aucune ne commence ainsi : « `bp d show` road\<Tab> » propose l’id de
Specs/roadmap.

| Commande                                    | Rôle                                     |
| ------------------------------------------- | ---------------------------------------- |
| [`bp completion bash`](#bp-completion-bash) | Afficher le script de complétion de bash |
| [`bp completion zsh`](#bp-completion-zsh)   | Afficher le script de complétion de zsh  |
| [`bp completion fish`](#bp-completion-fish) | Afficher le script de complétion de fish |
| [`bp completion pwsh`](#bp-completion-pwsh) | Afficher le script de complétion de pwsh |

## bp completion bash

Afficher le script de complétion de bash.

```sh
bp completion bash [options]
```

## bp completion zsh

Afficher le script de complétion de zsh.

```sh
bp completion zsh [options]
```

## bp completion fish

Afficher le script de complétion de fish.

```sh
bp completion fish [options]
```

## bp completion pwsh

Afficher le script de complétion de pwsh.

```sh
bp completion pwsh [options]
```
