---
# Written by `pnpm commands` from the help of bp: don’t edit it.
title: 'bp groups'
description: 'Lister les groupes de membres, et les gérer.'
editUrl: false
sidebar: { order: 29 }
translationOf: 'e85e4af6e30d'
---

Lister les groupes de membres, et les gérer.

En plus court : `bp g`.

Un groupe donne à ses membres accès aux pages ensemble, et se mentionne d’un coup. Il se désigne par son nom ou son identifiant. Tout sauf list, show et members list est réservé aux administrateurs de l’espace de travail. Les groupes de projets sont `bp pg` ; les pages qu’un groupe lit en premier sont `bp d read-first` `--group`.

| Commande                                                | Rôle                                                         |
| ------------------------------------------------------- | ------------------------------------------------------------ |
| [`bp groups list`](#bp-groups-list)                     | Lister les groupes, par nom                                  |
| [`bp groups show`](#bp-groups-show)                     | Afficher un groupe et ses membres                            |
| [`bp groups create`](#bp-groups-create)                 | Créer un groupe de membres                                   |
| [`bp groups update`](#bp-groups-update)                 | Renommer un groupe, ou changer sa description                |
| [`bp groups remove`](#bp-groups-remove)                 | Supprimer des groupes                                        |
| [`bp groups members`](#bp-groups-members)               | Lister les membres d’un groupe, en ajouter et en retirer     |
| [`bp groups members list`](#bp-groups-members-list)     | Lister les membres d’un groupe, les premiers ajoutés d’abord |
| [`bp groups members add`](#bp-groups-members-add)       | Ajouter des membres à un groupe                              |
| [`bp groups members remove`](#bp-groups-members-remove) | Retirer des membres d’un groupe                              |

## bp groups list

Lister les groupes, par nom.

En plus court : `bp groups ls`.

```sh
bp groups list [options] [recherche]
```

La recherche porte sur les noms. En mode interactif, une vue : Entrée affiche un groupe, m ouvre ses membres, et pour les administrateurs n crée un groupe, e en modifie un, d en supprime un.

| Option                 | Rôle                                                      |
| ---------------------- | --------------------------------------------------------- |
| `--limit, -L <nombre>` | affiche au plus ce nombre d’éléments (par défaut : 30)    |
| `--all`                | affiche tous les éléments, en récupérant toutes les pages |

## bp groups show

Afficher un groupe et ses membres.

```sh
bp groups show [options] <groupe>
```

## bp groups create

Créer un groupe de membres.

En plus court : `bp groups add`.

```sh
bp groups create [options] <nom>
```

Deux groupes ne peuvent pas avoir le même nom, quelle que soit la casse.

| Option                        | Rôle                                     |
| ----------------------------- | ---------------------------------------- |
| `--description <description>` | sa description                           |
| `--member, -m <membre>`       | un membre à y ajouter ; peut être répété |

## bp groups update

Renommer un groupe, ou changer sa description.

En plus court : `bp groups edit`.

```sh
bp groups update [options] <groupe>
```

Seul ce qui est donné change ; `--description` "" l’efface. Sans option en mode interactif, un formulaire propose les deux.

| Option                        | Rôle            |
| ----------------------------- | --------------- |
| `--name <nom>`                | son nouveau nom |
| `--description <description>` | sa description  |

## bp groups remove

Supprimer des groupes.

En plus court : `bp groups rm`.

```sh
bp groups remove [options] <groupe>...
```

Leurs membres restent dans l’espace de travail, sans l’accès que le groupe leur donnait.

## bp groups members

Lister les membres d’un groupe, en ajouter et en retirer.

## bp groups members list

Lister les membres d’un groupe, les premiers ajoutés d’abord.

En plus court : `bp groups members ls`.

```sh
bp groups members list [options] <groupe>
```

En mode interactif, une vue : pour les administrateurs, a ajoute des membres et d en retire un.

| Option                 | Rôle                                                      |
| ---------------------- | --------------------------------------------------------- |
| `--limit, -L <nombre>` | affiche au plus ce nombre d’éléments (par défaut : 30)    |
| `--all`                | affiche tous les éléments, en récupérant toutes les pages |

## bp groups members add

Ajouter des membres à un groupe.

```sh
bp groups members add [options] <groupe> <membre>...
```

## bp groups members remove

Retirer des membres d’un groupe.

En plus court : `bp groups members rm`.

```sh
bp groups members remove [options] <groupe> <membre>...
```
