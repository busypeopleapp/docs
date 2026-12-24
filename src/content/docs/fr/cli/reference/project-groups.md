---
# Written by `pnpm commands` from the help of bp: don’t edit it.
title: 'bp project-groups'
description: 'Gérer les groupes de projets.'
editUrl: false
sidebar: { order: 12 }
translationOf: '54615f7afd31'
---

Gérer les groupes de projets.

En plus court : `bp pg`.

Un groupe de projets rassemble des projets : ses membres sont membres de ses projets, et ses statuts de tâche et catégories de labels sont aussi les leurs.

| Commande                                                                            | Rôle                                                                                        |
| ----------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| [`bp project-groups list`](#bp-project-groups-list)                                 | Lister les groupes de projets                                                               |
| [`bp project-groups show`](#bp-project-groups-show)                                 | Afficher un groupe de projets : ses détails et ses projets                                  |
| [`bp project-groups create`](#bp-project-groups-create)                             | Créer un groupe de projets                                                                  |
| [`bp project-groups update`](#bp-project-groups-update)                             | Modifier un groupe de projets                                                               |
| [`bp project-groups delete`](#bp-project-groups-delete)                             | Supprimer un groupe de projets ; ses projets restent, hors de tout groupe                   |
| [`bp project-groups members`](#bp-project-groups-members)                           | Gérer les membres d’un groupe de projets                                                    |
| [`bp project-groups members list`](#bp-project-groups-members-list)                 | Lister les membres d’un groupe de projets                                                   |
| [`bp project-groups members add`](#bp-project-groups-members-add)                   | Ajouter des membres à un groupe de projets                                                  |
| [`bp project-groups members rm`](#bp-project-groups-members-rm)                     | Retirer des membres d’un groupe de projets ; ils gardent ce qu’ils ont par d’autres groupes |
| [`bp project-groups admins`](#bp-project-groups-admins)                             | Donner ou retirer le rôle d’admin d’un groupe de projets                                    |
| [`bp project-groups admins add`](#bp-project-groups-admins-add)                     | Rendre des membres admins d’un groupe de projets                                            |
| [`bp project-groups admins rm`](#bp-project-groups-admins-rm)                       | Retirer le rôle d’admin à des membres d’un groupe de projets ; ils restent membres          |
| [`bp project-groups statuses`](#bp-project-groups-statuses)                         | Gérer les statuts de tâche                                                                  |
| [`bp project-groups statuses list`](#bp-project-groups-statuses-list)               | Lister les statuts de tâche                                                                 |
| [`bp project-groups statuses add`](#bp-project-groups-statuses-add)                 | Ajouter un statut de tâche                                                                  |
| [`bp project-groups statuses update`](#bp-project-groups-statuses-update)           | Modifier un statut de tâche                                                                 |
| [`bp project-groups statuses rm`](#bp-project-groups-statuses-rm)                   | Supprimer un statut de tâche                                                                |
| [`bp project-groups labels`](#bp-project-groups-labels)                             | Gérer les catégories de labels et leurs valeurs                                             |
| [`bp project-groups labels list`](#bp-project-groups-labels-list)                   | Lister les catégories de labels et leurs valeurs                                            |
| [`bp project-groups labels add`](#bp-project-groups-labels-add)                     | Ajouter une catégorie de labels                                                             |
| [`bp project-groups labels update`](#bp-project-groups-labels-update)               | Modifier une catégorie de labels                                                            |
| [`bp project-groups labels rm`](#bp-project-groups-labels-rm)                       | Supprimer une catégorie de labels et ses valeurs                                            |
| [`bp project-groups labels values`](#bp-project-groups-labels-values)               | Gérer les valeurs d’une catégorie de labels                                                 |
| [`bp project-groups labels values add`](#bp-project-groups-labels-values-add)       | Ajouter une valeur à une catégorie de labels                                                |
| [`bp project-groups labels values update`](#bp-project-groups-labels-values-update) | Modifier ou déplacer une valeur d’une catégorie de labels                                   |
| [`bp project-groups labels values rm`](#bp-project-groups-labels-values-rm)         | Supprimer une valeur d’une catégorie de labels                                              |

## bp project-groups list

Lister les groupes de projets.

En plus court : `bp project-groups ls`.

```sh
bp project-groups list [options]
```

| Option                 | Rôle                                                      |
| ---------------------- | --------------------------------------------------------- |
| `--limit, -L <nombre>` | affiche au plus ce nombre d’éléments (par défaut : 30)    |
| `--all`                | affiche tous les éléments, en récupérant toutes les pages |

## bp project-groups show

Afficher un groupe de projets : ses détails et ses projets.

```sh
bp project-groups show [options] <groupe>
```

| Option      | Rôle                                                |
| ----------- | --------------------------------------------------- |
| `--web, -W` | l’ouvre dans le navigateur plutôt que de l’afficher |

## bp project-groups create

Créer un groupe de projets.

En plus court : `bp project-groups add`.

```sh
bp project-groups create [options] <nom>
```

Le serveur tire son slug du nom ; `bp pg update` `--slug` le change. Les admins de l’espace de travail créent les groupes.

| Option                        | Rôle                                                                  |
| ----------------------------- | --------------------------------------------------------------------- |
| `--description <description>` | sa description                                                        |
| `--icon <nom>`                | le nom de son icône Lucide, comme folder                              |
| `--private`                   | visible seulement de ses membres et des admins de l’espace de travail |

## bp project-groups update

Modifier un groupe de projets.

En plus court : `bp project-groups edit`.

```sh
bp project-groups update [options] <groupe>
```

| Option                        | Rôle                                                     |
| ----------------------------- | -------------------------------------------------------- |
| `--name <nom>`                | le nouveau nom                                           |
| `--slug <slug>`               | le nouveau slug : lettres minuscules, chiffres et tirets |
| `--description <description>` | la nouvelle description ; vide la retire                 |
| `--icon <nom>`                | le nouveau nom d’icône Lucide ; vide le retire           |
| `--private`                   | privé, ou ouvert avec `--private=false`                  |

## bp project-groups delete

Supprimer un groupe de projets ; ses projets restent, hors de tout groupe.

En plus court : `bp project-groups rm`.

```sh
bp project-groups delete [options] <groupe>
```

## bp project-groups members

Gérer les membres d’un groupe de projets.

En plus court : `bp project-groups m`.

Les membres d’un groupe sont membres de chacun de ses projets. Ses admins le gèrent : `bp pg admins`.

## bp project-groups members list

Lister les membres d’un groupe de projets.

En plus court : `bp project-groups members ls`.

```sh
bp project-groups members list [options] <groupe>
```

| Option                 | Rôle                                                                                        |
| ---------------------- | ------------------------------------------------------------------------------------------- |
| `--limit, -L <nombre>` | affiche au plus ce nombre d’éléments (par défaut : 30)                                      |
| `--all`                | affiche tous les éléments, en récupérant toutes les pages                                   |
| `--admins`             | seulement les admins du groupe                                                              |
| `--search, -s <mots>`  | seulement les membres dont les noms ou l’e-mail contiennent ces mots (3 caractères ou plus) |

## bp project-groups members add

Ajouter des membres à un groupe de projets.

```sh
bp project-groups members add [options] <groupe> <membre>...
```

## bp project-groups members rm

Retirer des membres d’un groupe de projets ; ils gardent ce qu’ils ont par d’autres groupes.

En plus court : `bp project-groups members remove`.

```sh
bp project-groups members rm [options] <groupe> <membre>...
```

## bp project-groups admins

Donner ou retirer le rôle d’admin d’un groupe de projets.

Donner le rôle d’admin rend d’abord le membre membre du groupe si besoin ; le retirer le laisse membre. `bp pg members ls` `--admins` les liste.

## bp project-groups admins add

Rendre des membres admins d’un groupe de projets.

```sh
bp project-groups admins add [options] <groupe> <membre>...
```

## bp project-groups admins rm

Retirer le rôle d’admin à des membres d’un groupe de projets ; ils restent membres.

En plus court : `bp project-groups admins remove`.

```sh
bp project-groups admins rm [options] <groupe> <membre>...
```

## bp project-groups statuses

Gérer les statuts de tâche.

En plus court : `bp project-groups st`.

Une tâche sans statut est à faire. Chaque statut dit de quels statuts une tâche peut venir : `--from-todo` pour une tâche sans statut, `--after` pour les autres.

## bp project-groups statuses list

Lister les statuts de tâche.

En plus court : `bp project-groups statuses ls`.

```sh
bp project-groups statuses list [options] <groupe>
```

## bp project-groups statuses add

Ajouter un statut de tâche.

En plus court : `bp project-groups statuses create`.

```sh
bp project-groups statuses add [options] <groupe> <nom>
```

| Option              | Rôle                                                               |
| ------------------- | ------------------------------------------------------------------ |
| `--color <couleur>` | sa couleur, comme #0a6cb0 ; vide pour aucune                       |
| `--from-todo`       | une tâche sans statut peut y passer                                |
| `--after <statut>`  | un statut dont une tâche peut venir, répétable ; remplace la liste |

## bp project-groups statuses update

Modifier un statut de tâche.

En plus court : `bp project-groups statuses edit`.

```sh
bp project-groups statuses update [options] <groupe> <statut>
```

| Option              | Rôle                                                               |
| ------------------- | ------------------------------------------------------------------ |
| `--name <nom>`      | le nouveau nom                                                     |
| `--color <couleur>` | sa couleur, comme #0a6cb0 ; vide pour aucune                       |
| `--from-todo`       | une tâche sans statut peut y passer                                |
| `--after <statut>`  | un statut dont une tâche peut venir, répétable ; remplace la liste |

## bp project-groups statuses rm

Supprimer un statut de tâche.

En plus court : `bp project-groups statuses remove`, `bp project-groups statuses delete`.

```sh
bp project-groups statuses rm [options] <groupe> <statut>
```

## bp project-groups labels

Gérer les catégories de labels et leurs valeurs.

En plus court : `bp project-groups lb`.

Un label est une valeur d’une catégorie, écrit catégorie::valeur (priority::high). Une catégorie n’admet qu’une valeur par tâche, sauf avec `--multiple`. Un projet utilise aussi les catégories de son groupe.

## bp project-groups labels list

Lister les catégories de labels et leurs valeurs.

En plus court : `bp project-groups labels ls`.

```sh
bp project-groups labels list [options] <groupe>
```

## bp project-groups labels add

Ajouter une catégorie de labels.

En plus court : `bp project-groups labels create`.

```sh
bp project-groups labels add [options] <groupe> <nom> [valeur...]
```

| Option                        | Rôle                                                            |
| ----------------------------- | --------------------------------------------------------------- |
| `--short <nom>`               | un nom court de 1 à 5 caractères, affiché là où la place manque |
| `--color <couleur>`           | sa couleur, comme #0a6cb0                                       |
| `--description <description>` | sa description                                                  |
| `--multiple`                  | une tâche peut avoir plusieurs de ses valeurs                   |
| `--priority <priorité>`       | sa priorité, de 0 (affichée en premier) à 5 (en dernier)        |

## bp project-groups labels update

Modifier une catégorie de labels.

En plus court : `bp project-groups labels edit`.

```sh
bp project-groups labels update [options] <groupe> <catégorie>
```

| Option                        | Rôle                                                            |
| ----------------------------- | --------------------------------------------------------------- |
| `--name <nom>`                | le nouveau nom                                                  |
| `--short <nom>`               | un nom court de 1 à 5 caractères, affiché là où la place manque |
| `--color <couleur>`           | sa couleur, comme #0a6cb0                                       |
| `--description <description>` | sa description                                                  |
| `--multiple`                  | une tâche peut avoir plusieurs de ses valeurs                   |
| `--priority <priorité>`       | sa priorité, de 0 (affichée en premier) à 5 (en dernier)        |

## bp project-groups labels rm

Supprimer une catégorie de labels et ses valeurs.

En plus court : `bp project-groups labels remove`, `bp project-groups labels delete`.

```sh
bp project-groups labels rm [options] <groupe> <catégorie>
```

## bp project-groups labels values

Gérer les valeurs d’une catégorie de labels.

En plus court : `bp project-groups labels v`.

## bp project-groups labels values add

Ajouter une valeur à une catégorie de labels.

En plus court : `bp project-groups labels values create`.

```sh
bp project-groups labels values add [options] <groupe> <catégorie> <valeur>
```

| Option                        | Rôle                                                            |
| ----------------------------- | --------------------------------------------------------------- |
| `--short <nom>`               | un nom court de 1 à 5 caractères, affiché là où la place manque |
| `--color <couleur>`           | sa couleur, comme #0a6cb0                                       |
| `--description <description>` | sa description                                                  |

## bp project-groups labels values update

Modifier ou déplacer une valeur d’une catégorie de labels.

En plus court : `bp project-groups labels values edit`.

```sh
bp project-groups labels values update [options] <groupe> <catégorie> <valeur>
```

| Option                        | Rôle                                                            |
| ----------------------------- | --------------------------------------------------------------- |
| `--name <nom>`                | le nouveau nom                                                  |
| `--position <position>`       | sa nouvelle position dans la catégorie, à partir de 0           |
| `--short <nom>`               | un nom court de 1 à 5 caractères, affiché là où la place manque |
| `--color <couleur>`           | sa couleur, comme #0a6cb0                                       |
| `--description <description>` | sa description                                                  |

## bp project-groups labels values rm

Supprimer une valeur d’une catégorie de labels.

En plus court : `bp project-groups labels values remove`, `bp project-groups labels values delete`.

```sh
bp project-groups labels values rm [options] <groupe> <catégorie> <valeur>
```
