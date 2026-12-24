---
# Written by `pnpm commands` from the help of bp: don’t edit it.
title: 'bp milestones'
description: 'Gérer les jalons d’un projet.'
editUrl: false
sidebar: { order: 14 }
translationOf: 'd6b93b35549d'
---

Gérer les jalons d’un projet.

En plus court : `bp ms`.

Un jalon est un objectif du projet vers lequel des tâches avancent, avec une échéance facultative. Il se désigne par son nom (sans tenir compte de la casse) ou son id, dans le projet de `--project` ou de la préférence default-project. Les jalons doivent être activés dans le projet (`bp p update` `--milestones`).

| Commande                                            | Rôle                                                  |
| --------------------------------------------------- | ----------------------------------------------------- |
| [`bp milestones list`](#bp-milestones-list)         | Lister les jalons ouverts, par échéance               |
| [`bp milestones show`](#bp-milestones-show)         | Afficher un jalon et ses tâches                       |
| [`bp milestones create`](#bp-milestones-create)     | Créer un jalon                                        |
| [`bp milestones update`](#bp-milestones-update)     | Renommer un jalon, ou changer son échéance            |
| [`bp milestones complete`](#bp-milestones-complete) | Marquer un jalon terminé ; ses tâches ne changent pas |
| [`bp milestones reopen`](#bp-milestones-reopen)     | Rouvrir un jalon terminé                              |
| [`bp milestones delete`](#bp-milestones-delete)     | Supprimer un jalon ; ses tâches restent, sans jalon   |

## bp milestones list

Lister les jalons ouverts, par échéance.

En plus court : `bp milestones ls`.

```sh
bp milestones list [options]
```

| Option               | Rôle                                                                 |
| -------------------- | -------------------------------------------------------------------- |
| `--project <projet>` | le projet : son slug ou son id ; sinon la préférence default-project |
| `--completed, -c`    | montre aussi les jalons terminés                                     |

## bp milestones show

Afficher un jalon et ses tâches.

```sh
bp milestones show [options] <jalon>
```

| Option               | Rôle                                                                 |
| -------------------- | -------------------------------------------------------------------- |
| `--project <projet>` | le projet : son slug ou son id ; sinon la préférence default-project |

## bp milestones create

Créer un jalon.

En plus court : `bp milestones add`.

```sh
bp milestones create [options] <nom>
```

| Option                   | Rôle                                                                        |
| ------------------------ | --------------------------------------------------------------------------- |
| `--project <projet>`     | le projet : son slug ou son id ; sinon la préférence default-project        |
| `--due <jour>`           | son jour d’échéance : 2026-12-31, demain, vendredi, +2w... ; none la retire |
| `--description <valeur>` | sa description, en Markdown ; - la lit sur l’entrée standard                |

## bp milestones update

Renommer un jalon, ou changer son échéance.

En plus court : `bp milestones edit`.

```sh
bp milestones update [options] <jalon>
```

Seules les options données changent ; `--due` none retire l’échéance. Sa description est une page : `bp docs` la modifie.

| Option               | Rôle                                                                        |
| -------------------- | --------------------------------------------------------------------------- |
| `--project <projet>` | le projet : son slug ou son id ; sinon la préférence default-project        |
| `--name <nom>`       | son nouveau nom, unique dans le projet                                      |
| `--due <jour>`       | son jour d’échéance : 2026-12-31, demain, vendredi, +2w... ; none la retire |

## bp milestones complete

Marquer un jalon terminé ; ses tâches ne changent pas.

En plus court : `bp milestones done`.

```sh
bp milestones complete [options] <jalon>
```

| Option               | Rôle                                                                 |
| -------------------- | -------------------------------------------------------------------- |
| `--project <projet>` | le projet : son slug ou son id ; sinon la préférence default-project |

## bp milestones reopen

Rouvrir un jalon terminé.

```sh
bp milestones reopen [options] <jalon>
```

| Option               | Rôle                                                                 |
| -------------------- | -------------------------------------------------------------------- |
| `--project <projet>` | le projet : son slug ou son id ; sinon la préférence default-project |

## bp milestones delete

Supprimer un jalon ; ses tâches restent, sans jalon.

En plus court : `bp milestones rm`.

```sh
bp milestones delete [options] <jalon>
```

| Option               | Rôle                                                                 |
| -------------------- | -------------------------------------------------------------------- |
| `--project <projet>` | le projet : son slug ou son id ; sinon la préférence default-project |
