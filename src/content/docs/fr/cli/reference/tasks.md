---
# Written by `pnpm commands` from the help of bp: don’t edit it.
title: 'bp tasks'
description: 'Gérer les tâches des projets.'
editUrl: false
sidebar: { order: 16 }
translationOf: '6453bec6ada9'
---

Gérer les tâches des projets.

En plus court : `bp t`.

Une tâche se désigne par son numéro dans l’espace de travail, # facultatif : #124 ou 124. Les commandes sur les tâches d’un projet prennent `--project`, sinon la préférence default-project.

| Commande                                                  | Rôle                                                                                           |
| --------------------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| [`bp tasks list`](#bp-tasks-list)                         | Lister les tâches d’un projet                                                                  |
| [`bp tasks mine`](#bp-tasks-mine)                         | Lister mes tâches ouvertes, dans tous les projets                                              |
| [`bp tasks search`](#bp-tasks-search)                     | Chercher dans les tâches de tous les projets                                                   |
| [`bp tasks show`](#bp-tasks-show)                         | Afficher une tâche : ses champs, sa description, ses sous-tâches et ses pages                  |
| [`bp tasks create`](#bp-tasks-create)                     | Créer une tâche                                                                                |
| [`bp tasks update`](#bp-tasks-update)                     | Modifier les champs ou la description d’une tâche                                              |
| [`bp tasks batch`](#bp-tasks-batch)                       | Modifier d’un coup l’assignation, l’échéance, le jalon ou le sprint de plusieurs tâches        |
| [`bp tasks done`](#bp-tasks-done)                         | Marquer des tâches comme terminées                                                             |
| [`bp tasks undone`](#bp-tasks-undone)                     | Marquer des tâches terminées comme non terminées                                               |
| [`bp tasks close`](#bp-tasks-close)                       | Clore des tâches : finies sans être terminées                                                  |
| [`bp tasks reopen`](#bp-tasks-reopen)                     | Rouvrir des tâches closes, dans leur statut                                                    |
| [`bp tasks archive`](#bp-tasks-archive)                   | Archiver des tâches : elles quittent les listes                                                |
| [`bp tasks unarchive`](#bp-tasks-unarchive)               | Sortir des tâches des archives                                                                 |
| [`bp tasks move`](#bp-tasks-move)                         | Déplacer une tâche : dans l’ordre de sa colonne, vers un autre statut, ou sous une autre tâche |
| [`bp tasks delete`](#bp-tasks-delete)                     | Supprimer une tâche, avec ses sous-tâches                                                      |
| [`bp tasks comments`](#bp-tasks-comments)                 | Lire et modifier les commentaires d’une tâche                                                  |
| [`bp tasks comments list`](#bp-tasks-comments-list)       | Lister les fils de commentaires d’une tâche, du plus ancien au plus récent                     |
| [`bp tasks comments edit`](#bp-tasks-comments-edit)       | Modifier un de vos commentaires                                                                |
| [`bp tasks comments delete`](#bp-tasks-comments-delete)   | Supprimer un commentaire                                                                       |
| [`bp tasks comments react`](#bp-tasks-comments-react)     | Réagir à un commentaire avec un emoji : un emoji, ou le :shortcode: d’un emoji personnalisé    |
| [`bp tasks comments unreact`](#bp-tasks-comments-unreact) | Retirer une de vos réactions                                                                   |
| [`bp tasks comment`](#bp-tasks-comment)                   | Commenter une tâche, ou répondre dans un fil                                                   |
| [`bp tasks pages`](#bp-tasks-pages)                       | Lister, lier et délier les pages d’une tâche                                                   |
| [`bp tasks pages list`](#bp-tasks-pages-list)             | Lister les pages liées à une tâche                                                             |
| [`bp tasks pages link`](#bp-tasks-pages-link)             | Lier des pages à une tâche                                                                     |
| [`bp tasks pages unlink`](#bp-tasks-pages-unlink)         | Délier des pages d’une tâche                                                                   |

## bp tasks list

Lister les tâches d’un projet.

En plus court : `bp tasks ls`.

```sh
bp tasks list [options]
```

Les tâches ouvertes, les plus récentes d’abord, sauf avec `--completed` ou `--archived`. Les filtres s’ajoutent : une tâche répond à chacun, et à l’une des valeurs d’une option répétée (mais à chaque `--label`).

| Option                    | Rôle                                                                                                                      |
| ------------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| `--project <projet>`      | le projet : son slug ou son id ; sinon la préférence default-project                                                      |
| `--assignee, -a <membre>` | les tâches assignées à ce membre (à répéter) : me, un e-mail, un nom ou un id ; none pour personne, seul ou avec d’autres |
| `--status, -s <statut>`   | les tâches avec ce statut (à répéter) : un nom ou un id ; todo pour aucun, seul ou avec d’autres                          |
| `--milestone, -m <jalon>` | les tâches de ce jalon (à répéter) : un nom ou un id ; none pour aucun, seul ou avec d’autres                             |
| `--sprint <sprint>`       | les tâches prévues dans ce sprint (à répéter) : un numéro ou current ; none pour aucun, seul ou avec d’autres             |
| `--label, -l <étiquette>` | les tâches avec cette étiquette (à répéter : chacune) : catégorie::valeur, une valeur ou un id                            |
| `--labels <filtre>`       | un filtre d’étiquettes : priority::high and not area::\[api, web\], catégorie::\* pour toute valeur                       |
| `--due-before <jour>`     | les tâches dont l’échéance est ce jour ou avant                                                                           |
| `--due-after <jour>`      | les tâches dont l’échéance est ce jour ou après                                                                           |
| `--parent <tâche>`        | les sous-tâches de cette tâche                                                                                            |
| `--top-level`             | laisse de côté les sous-tâches                                                                                            |
| `--completed, -c`         | montre aussi les tâches finies : terminées et closes                                                                      |
| `--archived`              | montre aussi les tâches archivées                                                                                         |
| `--limit, -L <nombre>`    | affiche au plus ce nombre d’éléments (par défaut : 30)                                                                    |
| `--all`                   | affiche tous les éléments, en récupérant toutes les pages                                                                 |
| `--sort <champ>`          | trie selon ce champ : created, name, assignee, due_date, done_at, position                                                |
| `--desc`                  | trie dans l’ordre décroissant                                                                                             |

## bp tasks mine

Lister mes tâches ouvertes, dans tous les projets.

```sh
bp tasks mine [options]
```

Les tâches en retard d’abord, puis par échéance ; puis celles sans échéance, celles du sprint en cours de leur projet d’abord.

| Option                 | Rôle                                                      |
| ---------------------- | --------------------------------------------------------- |
| `--project <projet>`   | seulement les tâches de ce projet : son slug ou son id    |
| `--due-before <jour>`  | les tâches dont l’échéance est ce jour ou avant           |
| `--current-sprint`     | seulement les tâches du sprint en cours de leur projet    |
| `--limit, -L <nombre>` | affiche au plus ce nombre d’éléments (par défaut : 30)    |
| `--all`                | affiche tous les éléments, en récupérant toutes les pages |

## bp tasks search

Chercher dans les tâches de tous les projets.

```sh
bp tasks search [options] <mots...>
```

Trouve les tâches dont le nom et la description contiennent des mots commençant par chaque mot donné, sans tenir compte de la casse ni des accents ; un numéro trouve cette tâche. Les tâches ouvertes viennent d’abord, puis les finies et les archivées.

| Option                 | Rôle                                                      |
| ---------------------- | --------------------------------------------------------- |
| `--project <projet>`   | seulement les tâches de ce projet : son slug ou son id    |
| `--open`               | seulement les tâches ouvertes : ni finies ni archivées    |
| `--limit, -L <nombre>` | affiche au plus ce nombre d’éléments (par défaut : 30)    |
| `--all`                | affiche tous les éléments, en récupérant toutes les pages |

## bp tasks show

Afficher une tâche : ses champs, sa description, ses sous-tâches et ses pages.

En plus court : `bp tasks view`.

```sh
bp tasks show [options] <tâche>
```

| Option           | Rôle                                                |
| ---------------- | --------------------------------------------------- |
| `--comments, -c` | ajoute les fils de commentaires                     |
| `--web, -W`      | l’ouvre dans le navigateur plutôt que de l’afficher |

## bp tasks create

Créer une tâche.

En plus court : `bp tasks new`.

```sh
bp tasks create [options] [nom...]
```

Crée la tâche dans `--project` (sinon la préférence default-project), ou sous `--parent`. Sa description vient de `--body`, `--body-file` ou de l’éditeur (`-e`), en Markdown. Sans nom, un formulaire le demande en mode interactif, avec sa description, son statut et la personne assignée.

| Option                      | Rôle                                                                                    |
| --------------------------- | --------------------------------------------------------------------------------------- |
| `--project <projet>`        | le projet : son slug ou son id ; sinon la préférence default-project                    |
| `--assignee, -a <membre>`   | le membre à qui elle est assignée : me, un e-mail, un nom ou un id ; none pour personne |
| `--status, -s <statut>`     | son statut : un nom ou un id ; todo pour aucun                                          |
| `--milestone, -m <jalon>`   | son jalon : un nom ou un id ; none pour aucun                                           |
| `--sprint <sprint>`         | le sprint où elle est prévue : un numéro ou current ; none pour aucun                   |
| `--label, -l <étiquette>`   | une étiquette : catégorie::valeur, une valeur ou un id (à répéter) ; none pour aucune   |
| `--due <jour>`              | son jour d’échéance : 2026-12-31, demain, vendredi, +2w... ; none la retire             |
| `--parent, -p <tâche>`      | en fait une sous-tâche de cette tâche, dans son projet                                  |
| `--body, -b <Markdown>`     | le texte, en Markdown                                                                   |
| `--body-file, -F <fichier>` | lit le texte, en Markdown, dans ce fichier ; - lit l’entrée standard                    |
| `--editor, -e`              | écrit le texte dans l’éditeur (`$VISUAL`, `$EDITOR` ou la préférence editor)            |

## bp tasks update

Modifier les champs ou la description d’une tâche.

En plus court : `bp tasks edit`.

```sh
bp tasks update [options] <tâche>
```

Seules les options données changent. `--label` remplace toutes les étiquettes, `--add-label` et `--rm-label` en changent certaines. `--body`, `--body-file` ou l’éditeur (`-e`, sur la description actuelle) écrivent une nouvelle version de la description. `bp t move` change sa parente ou sa place.

| Option                      | Rôle                                                                                    |
| --------------------------- | --------------------------------------------------------------------------------------- |
| `--name, -N <nom>`          | son nouveau nom                                                                         |
| `--assignee, -a <membre>`   | le membre à qui elle est assignée : me, un e-mail, un nom ou un id ; none pour personne |
| `--status, -s <statut>`     | son statut : un nom ou un id ; todo pour aucun                                          |
| `--milestone, -m <jalon>`   | son jalon : un nom ou un id ; none pour aucun                                           |
| `--sprint <sprint>`         | le sprint où elle est prévue : un numéro ou current ; none pour aucun                   |
| `--label, -l <étiquette>`   | une étiquette : catégorie::valeur, une valeur ou un id (à répéter) ; none pour aucune   |
| `--due <jour>`              | son jour d’échéance : 2026-12-31, demain, vendredi, +2w... ; none la retire             |
| `--add-label <étiquette>`   | ajoute cette étiquette (à répéter)                                                      |
| `--rm-label <étiquette>`    | retire cette étiquette (à répéter)                                                      |
| `--body, -b <Markdown>`     | le texte, en Markdown                                                                   |
| `--body-file, -F <fichier>` | lit le texte, en Markdown, dans ce fichier ; - lit l’entrée standard                    |
| `--editor, -e`              | écrit le texte dans l’éditeur (`$VISUAL`, `$EDITOR` ou la préférence editor)            |

## bp tasks batch

Modifier d’un coup l’assignation, l’échéance, le jalon ou le sprint de plusieurs tâches.

```sh
bp tasks batch [options] <tâche...>
```

Chaque tâche reçoit les valeurs données, en une modification par projet. `bp t update` modifie les autres champs, une tâche à la fois ; `bp t done`, close et archive prennent aussi plusieurs tâches.

| Option                    | Rôle                                                                                    |
| ------------------------- | --------------------------------------------------------------------------------------- |
| `--assignee, -a <membre>` | le membre à qui elle est assignée : me, un e-mail, un nom ou un id ; none pour personne |
| `--due <jour>`            | son jour d’échéance : 2026-12-31, demain, vendredi, +2w... ; none la retire             |
| `--milestone, -m <jalon>` | son jalon : un nom ou un id ; none pour aucun                                           |
| `--sprint <sprint>`       | le sprint où elle est prévue : un numéro ou current ; none pour aucun                   |

## bp tasks done

Marquer des tâches comme terminées.

En plus court : `bp tasks complete`.

```sh
bp tasks done [options] <tâche...>
```

| Option             | Rôle                                         |
| ------------------ | -------------------------------------------- |
| `--with-sub-tasks` | fait de même pour leurs sous-tâches ouvertes |

## bp tasks undone

Marquer des tâches terminées comme non terminées.

```sh
bp tasks undone [options] <tâche...>
```

## bp tasks close

Clore des tâches : finies sans être terminées.

```sh
bp tasks close [options] <tâche...>
```

| Option             | Rôle                                         |
| ------------------ | -------------------------------------------- |
| `--with-sub-tasks` | fait de même pour leurs sous-tâches ouvertes |

## bp tasks reopen

Rouvrir des tâches closes, dans leur statut.

```sh
bp tasks reopen [options] <tâche...>
```

## bp tasks archive

Archiver des tâches : elles quittent les listes.

```sh
bp tasks archive [options] <tâche...>
```

## bp tasks unarchive

Sortir des tâches des archives.

```sh
bp tasks unarchive [options] <tâche...>
```

## bp tasks move

Déplacer une tâche : dans l’ordre de sa colonne, vers un autre statut, ou sous une autre tâche.

En plus court : `bp tasks mv`.

```sh
bp tasks move [options] <tâche>
```

`--after` et `--before` la placent à côté d’une tâche, dans la colonne de cette tâche ou parmi ses voisines ; sans eux, elle va en haut. Une tâche placée sous une parente quitte son jalon et son sprint.

| Option                  | Rôle                                                                          |
| ----------------------- | ----------------------------------------------------------------------------- |
| `--after <tâche>`       | la place juste après cette tâche                                              |
| `--before <tâche>`      | la place juste avant cette tâche                                              |
| `--status, -s <statut>` | la passe à ce statut : un nom ou un id ; todo pour aucun                      |
| `--parent, -p <tâche>`  | en fait une sous-tâche de cette tâche ; none en fait une tâche à part entière |

## bp tasks delete

Supprimer une tâche, avec ses sous-tâches.

En plus court : `bp tasks rm`.

```sh
bp tasks delete [options] <tâche>
```

## bp tasks comments

Lire et modifier les commentaires d’une tâche.

En plus court : `bp tasks c`.

Un commentaire se désigne par sa place, telle que `bp t comments ls` l’affiche (1.2 : le deuxième commentaire du premier fil), ou par son id. `bp t comment` en écrit un.

## bp tasks comments list

Lister les fils de commentaires d’une tâche, du plus ancien au plus récent.

En plus court : `bp tasks comments ls`.

```sh
bp tasks comments list [options] <tâche>
```

## bp tasks comments edit

Modifier un de vos commentaires.

```sh
bp tasks comments edit [options] <tâche> <commentaire>
```

Le nouveau texte vient de `--body`, `--body-file` ou de l’éditeur, ouvert sur le commentaire ; sans eux, l’éditeur s’ouvre en mode interactif.

| Option                      | Rôle                                                                         |
| --------------------------- | ---------------------------------------------------------------------------- |
| `--body, -b <Markdown>`     | le texte, en Markdown                                                        |
| `--body-file, -F <fichier>` | lit le texte, en Markdown, dans ce fichier ; - lit l’entrée standard         |
| `--editor, -e`              | écrit le texte dans l’éditeur (`$VISUAL`, `$EDITOR` ou la préférence editor) |

## bp tasks comments delete

Supprimer un commentaire.

En plus court : `bp tasks comments rm`.

```sh
bp tasks comments delete [options] <tâche> <commentaire>
```

## bp tasks comments react

Réagir à un commentaire avec un emoji : un emoji, ou le :shortcode: d’un emoji personnalisé.

```sh
bp tasks comments react [options] <tâche> <commentaire> <emoji>
```

## bp tasks comments unreact

Retirer une de vos réactions.

```sh
bp tasks comments unreact [options] <tâche> <commentaire> <emoji>
```

## bp tasks comment

Commenter une tâche, ou répondre dans un fil.

En plus court : `bp tasks cm`.

```sh
bp tasks comment [options] <tâche>
```

Le commentaire est en Markdown, sans titres ni tableaux, depuis `--body`, `--body-file` ou l’éditeur ; sans eux, l’éditeur s’ouvre en mode interactif. `--reply-to` répond dans le fil d’un commentaire.

| Option                         | Rôle                                                                         |
| ------------------------------ | ---------------------------------------------------------------------------- |
| `--reply-to, -r <commentaire>` | répond dans le fil de ce commentaire : sa place (1, 1.2) ou son id           |
| `--body, -b <Markdown>`        | le texte, en Markdown                                                        |
| `--body-file, -F <fichier>`    | lit le texte, en Markdown, dans ce fichier ; - lit l’entrée standard         |
| `--editor, -e`                 | écrit le texte dans l’éditeur (`$VISUAL`, `$EDITOR` ou la préférence editor) |

## bp tasks pages

Lister, lier et délier les pages d’une tâche.

Une page se désigne par son id ou son chemin (Specs/roadmap), comme `bp d ls` les montre.

## bp tasks pages list

Lister les pages liées à une tâche.

En plus court : `bp tasks pages ls`.

```sh
bp tasks pages list [options] <tâche>
```

## bp tasks pages link

Lier des pages à une tâche.

```sh
bp tasks pages link [options] <tâche> <page>...
```

## bp tasks pages unlink

Délier des pages d’une tâche.

```sh
bp tasks pages unlink [options] <tâche> <page>...
```
