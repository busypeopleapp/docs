---
# Written by `pnpm commands` from the help of bp: don’t edit it.
title: 'bp sprints'
description: 'Afficher et clore les sprints d’un projet.'
editUrl: false
sidebar: { order: 15 }
translationOf: 'b08c0bb5deed'
---

Afficher et clore les sprints d’un projet.

En plus court : `bp sp`.

Les sprints sont des périodes de même durée, numérotées à partir de 1, qui se suivent selon les réglages de sprints du projet (`bp p update` `--sprints`). Un sprint se désigne par son numéro, ou current, dans le projet de `--project` ou de la préférence default-project.

| Commande                                | Rôle                                                                                              |
| --------------------------------------- | ------------------------------------------------------------------------------------------------- |
| [`bp sprints list`](#bp-sprints-list)   | Lister les sprints, du plus ancien, jusqu’à quelques-uns après celui en cours                     |
| [`bp sprints show`](#bp-sprints-show)   | Afficher un sprint et ses tâches ; celui en cours par défaut                                      |
| [`bp sprints close`](#bp-sprints-close) | Clore le sprint en cours : ses tâches ouvertes passent au suivant, qui devient le sprint en cours |

## bp sprints list

Lister les sprints, du plus ancien, jusqu’à quelques-uns après celui en cours.

En plus court : `bp sprints ls`.

```sh
bp sprints list [options]
```

| Option                | Rôle                                                                         |
| --------------------- | ---------------------------------------------------------------------------- |
| `--project <projet>`  | le projet : son slug ou son id ; sinon la préférence default-project         |
| `--upcoming <valeur>` | combien de sprints montrer après celui en cours, jusqu’à 52 (par défaut : 3) |

## bp sprints show

Afficher un sprint et ses tâches ; celui en cours par défaut.

```sh
bp sprints show [options] [sprint|current]
```

| Option               | Rôle                                                                 |
| -------------------- | -------------------------------------------------------------------- |
| `--project <projet>` | le projet : son slug ou son id ; sinon la préférence default-project |

## bp sprints close

Clore le sprint en cours : ses tâches ouvertes passent au suivant, qui devient le sprint en cours.

```sh
bp sprints close [options]
```

| Option               | Rôle                                                                 |
| -------------------- | -------------------------------------------------------------------- |
| `--project <projet>` | le projet : son slug ou son id ; sinon la préférence default-project |
