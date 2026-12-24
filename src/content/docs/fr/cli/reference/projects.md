---
# Written by `pnpm commands` from the help of bp: don’t edit it.
title: 'bp projects'
description: 'Gérer les projets.'
editUrl: false
sidebar: { order: 13 }
translationOf: '87a531ce8d4f'
---

Gérer les projets.

En plus court : `bp p`.

Un projet se désigne par son slug ou son identifiant. Les commandes sur les tâches, jalons ou tableaux d’un projet prennent `--project`, ou la préférence default-project.

| Commande                                                                | Rôle                                                                                             |
| ----------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| [`bp projects list`](#bp-projects-list)                                 | Lister les projets                                                                               |
| [`bp projects show`](#bp-projects-show)                                 | Afficher un projet : ses détails, membres et sprints                                             |
| [`bp projects create`](#bp-projects-create)                             | Créer un projet                                                                                  |
| [`bp projects update`](#bp-projects-update)                             | Modifier un projet                                                                               |
| [`bp projects delete`](#bp-projects-delete)                             | Supprimer un projet, ses tâches, jalons et tableaux ; admins de l’espace de travail seulement    |
| [`bp projects archive`](#bp-projects-archive)                           | Archiver un projet : il passe en lecture seule et quitte les listes                              |
| [`bp projects unarchive`](#bp-projects-unarchive)                       | Ramener un projet archivé                                                                        |
| [`bp projects favorite`](#bp-projects-favorite)                         | Ajouter un projet à mes favoris                                                                  |
| [`bp projects unfavorite`](#bp-projects-unfavorite)                     | Retirer un projet de mes favoris                                                                 |
| [`bp projects move`](#bp-projects-move)                                 | Déplacer un projet dans un groupe, ou hors de son groupe avec none                               |
| [`bp projects members`](#bp-projects-members)                           | Gérer les membres d’un projet                                                                    |
| [`bp projects members list`](#bp-projects-members-list)                 | Lister les membres d’un projet                                                                   |
| [`bp projects members add`](#bp-projects-members-add)                   | Ajouter des membres à un projet                                                                  |
| [`bp projects members rm`](#bp-projects-members-rm)                     | Retirer des membres d’un projet ; ceux que donne son groupe restent                              |
| [`bp projects admins`](#bp-projects-admins)                             | Donner ou retirer le rôle d’admin d’un projet                                                    |
| [`bp projects admins add`](#bp-projects-admins-add)                     | Rendre des membres admins d’un projet                                                            |
| [`bp projects admins rm`](#bp-projects-admins-rm)                       | Retirer le rôle d’admin à des membres d’un projet ; ils restent membres                          |
| [`bp projects activity`](#bp-projects-activity)                         | Afficher ce qui s’est passé dans un projet, le plus récent d’abord                               |
| [`bp projects boards`](#bp-projects-boards)                             | Gérer les tableaux d’un projet, et les afficher en kanban                                        |
| [`bp projects boards list`](#bp-projects-boards-list)                   | Lister mes tableaux et les tableaux partagés d’un projet                                         |
| [`bp projects boards show`](#bp-projects-boards-show)                   | Afficher un tableau en kanban : déplacer les cartes au clavier                                   |
| [`bp projects boards create`](#bp-projects-boards-create)               | Créer un tableau                                                                                 |
| [`bp projects boards update`](#bp-projects-boards-update)               | Modifier un tableau                                                                              |
| [`bp projects boards delete`](#bp-projects-boards-delete)               | Supprimer un tableau ; ses tâches restent                                                        |
| [`bp projects statuses`](#bp-projects-statuses)                         | Gérer les statuts de tâche                                                                       |
| [`bp projects statuses list`](#bp-projects-statuses-list)               | Lister les statuts de tâche                                                                      |
| [`bp projects statuses add`](#bp-projects-statuses-add)                 | Ajouter un statut de tâche                                                                       |
| [`bp projects statuses update`](#bp-projects-statuses-update)           | Modifier un statut de tâche                                                                      |
| [`bp projects statuses rm`](#bp-projects-statuses-rm)                   | Supprimer un statut de tâche                                                                     |
| [`bp projects statuses inherit`](#bp-projects-statuses-inherit)         | Utiliser les statuts de tâche du groupe (on), ou une copie comme statuts propres du projet (off) |
| [`bp projects labels`](#bp-projects-labels)                             | Gérer les catégories de labels et leurs valeurs                                                  |
| [`bp projects labels list`](#bp-projects-labels-list)                   | Lister les catégories de labels et leurs valeurs                                                 |
| [`bp projects labels add`](#bp-projects-labels-add)                     | Ajouter une catégorie de labels                                                                  |
| [`bp projects labels update`](#bp-projects-labels-update)               | Modifier une catégorie de labels                                                                 |
| [`bp projects labels rm`](#bp-projects-labels-rm)                       | Supprimer une catégorie de labels et ses valeurs                                                 |
| [`bp projects labels values`](#bp-projects-labels-values)               | Gérer les valeurs d’une catégorie de labels                                                      |
| [`bp projects labels values add`](#bp-projects-labels-values-add)       | Ajouter une valeur à une catégorie de labels                                                     |
| [`bp projects labels values update`](#bp-projects-labels-values-update) | Modifier ou déplacer une valeur d’une catégorie de labels                                        |
| [`bp projects labels values rm`](#bp-projects-labels-values-rm)         | Supprimer une valeur d’une catégorie de labels                                                   |
| [`bp projects read-first`](#bp-projects-read-first)                     | Gérer les pages à lire d’abord d’un projet                                                       |
| [`bp projects read-first list`](#bp-projects-read-first-list)           | Lister les pages à lire d’abord, dans l’ordre                                                    |
| [`bp projects read-first pin`](#bp-projects-read-first-pin)             | Épingler des pages à lire d’abord, après les autres                                              |
| [`bp projects read-first unpin`](#bp-projects-read-first-unpin)         | Désépingler des pages à lire d’abord                                                             |
| [`bp projects read-first order`](#bp-projects-read-first-order)         | Mettre des pages épinglées en premier, dans cet ordre ; les autres suivent                       |
| [`bp projects calendar`](#bp-projects-calendar)                         | Afficher l’agenda d’un projet : échéances des tâches et jalons, et sprints                       |
| [`bp projects feed`](#bp-projects-feed)                                 | Gérer le flux iCal de l’agenda d’un projet                                                       |
| [`bp projects feed show`](#bp-projects-feed-show)                       | Dire si le projet a un flux, et quand une application l’a lu pour la dernière fois               |
| [`bp projects feed create`](#bp-projects-feed-create)                   | Créer un flux et afficher son URL secrète, ce qui met fin à la précédente                        |
| [`bp projects feed revoke`](#bp-projects-feed-revoke)                   | Mettre fin au flux : les applications abonnées ne reçoivent plus l’agenda                        |

## bp projects list

Lister les projets.

En plus court : `bp projects ls`.

```sh
bp projects list [options]
```

| Option                 | Rôle                                                                     |
| ---------------------- | ------------------------------------------------------------------------ |
| `--limit, -L <nombre>` | affiche au plus ce nombre d’éléments (par défaut : 30)                   |
| `--all`                | affiche tous les éléments, en récupérant toutes les pages                |
| `--mine, -m`           | seulement mes projets : favoris d’abord, puis les plus récemment actifs  |
| `--favorites, -f`      | seulement mes projets favoris                                            |
| `--group, -g <groupe>` | seulement les projets de ce groupe, ou none pour ceux sans groupe        |
| `--archived <valeur>`  | projets archivés : hide (par défaut), show ou only (par défaut : "hide") |
| `--search, -s <mots>`  | seulement les projets dont le nom contient ces mots                      |

## bp projects show

Afficher un projet : ses détails, membres et sprints.

```sh
bp projects show [options] <projet>
```

| Option      | Rôle                                                |
| ----------- | --------------------------------------------------- |
| `--web, -W` | l’ouvre dans le navigateur plutôt que de l’afficher |

## bp projects create

Créer un projet.

En plus court : `bp projects add`.

```sh
bp projects create [options] <nom>
```

Le serveur tire son slug du nom ; `bp p update` `--slug` le change. Hors groupe, les admins de l’espace de travail créent les projets ; dans un groupe, ses admins aussi. `--sprints` demande les trois réglages de sprint.

| Option                        | Rôle                                                                                       |
| ----------------------------- | ------------------------------------------------------------------------------------------ |
| `--group, -g <groupe>`        | le groupe de projets où le créer : ses membres, admins et labels deviennent ceux du projet |
| `--admin <membre>`            | un membre à rendre admin, répétable                                                        |
| `--member <membre>`           | un membre à ajouter, répétable                                                             |
| `--description <description>` | sa description ; vide la retire                                                            |
| `--icon <nom>`                | le nom de son icône Lucide, comme folder ; vide la retire                                  |
| `--private`                   | visible seulement de ses membres, ou ouvert avec `--private=false`                         |
| `--milestones`                | jalons activés, ou désactivés avec `--milestones=false`                                    |
| `--sprints`                   | sprints activés, ou désactivés avec `--sprints=false`                                      |
| `--sprint-start-day <jour>`   | le jour de la semaine où commencent les sprints, comme monday                              |
| `--sprint-length <jours>`     | la durée d’un sprint, en jours (1 à 365)                                                   |
| `--sprint-begin <AAAA-MM-JJ>` | le premier jour du sprint 1 (AAAA-MM-JJ), le jour de début                                 |

## bp projects update

Modifier un projet.

En plus court : `bp projects edit`.

```sh
bp projects update [options] <projet>
```

Seuls les flags donnés changent. Désactiver les jalons ou les sprints les masque sans rien supprimer ; une nouvelle durée de sprint ou un nouveau premier jour décale les dates de tous les sprints. `bp p move` change son groupe.

| Option                        | Rôle                                                               |
| ----------------------------- | ------------------------------------------------------------------ |
| `--name <nom>`                | le nouveau nom                                                     |
| `--slug <slug>`               | le nouveau slug : lettres minuscules, chiffres et tirets           |
| `--description <description>` | sa description ; vide la retire                                    |
| `--icon <nom>`                | le nom de son icône Lucide, comme folder ; vide la retire          |
| `--private`                   | visible seulement de ses membres, ou ouvert avec `--private=false` |
| `--milestones`                | jalons activés, ou désactivés avec `--milestones=false`            |
| `--sprints`                   | sprints activés, ou désactivés avec `--sprints=false`              |
| `--sprint-start-day <jour>`   | le jour de la semaine où commencent les sprints, comme monday      |
| `--sprint-length <jours>`     | la durée d’un sprint, en jours (1 à 365)                           |
| `--sprint-begin <AAAA-MM-JJ>` | le premier jour du sprint 1 (AAAA-MM-JJ), le jour de début         |

## bp projects delete

Supprimer un projet, ses tâches, jalons et tableaux ; admins de l’espace de travail seulement.

En plus court : `bp projects rm`.

```sh
bp projects delete [options] <projet>
```

## bp projects archive

Archiver un projet : il passe en lecture seule et quitte les listes.

```sh
bp projects archive [options] <projet>
```

## bp projects unarchive

Ramener un projet archivé.

```sh
bp projects unarchive [options] <projet>
```

## bp projects favorite

Ajouter un projet à mes favoris.

En plus court : `bp projects fav`.

```sh
bp projects favorite [options] <projet>
```

## bp projects unfavorite

Retirer un projet de mes favoris.

En plus court : `bp projects unfav`.

```sh
bp projects unfavorite [options] <projet>
```

## bp projects move

Déplacer un projet dans un groupe, ou hors de son groupe avec none.

En plus court : `bp projects mv`.

```sh
bp projects move [options] <projet> <groupe|none>
```

bp vérifie d’abord le déplacement et dit ce qu’il change : qui rejoint ou quitte le projet, les catégories de labels associées ou copiées, les statuts de tâche copiés ou remplacés. Il demande avant que quelqu’un ou quelque chose soit perdu (`--yes` en modes texte et JSON) ; `--dry-run` ne fait que le dire. Les conflits de labels arrêtent le déplacement (code 6).

| Option      | Rôle                                  |
| ----------- | ------------------------------------- |
| `--dry-run` | dire seulement ce que cela changerait |

## bp projects members

Gérer les membres d’un projet.

En plus court : `bp projects m`.

Les membres d’un projet sont les siens et ceux de son groupe. Retirer un membre, ou le rôle d’admin, est refusé tant que seul le groupe le donne : changez ceux du groupe (`bp pg members`).

## bp projects members list

Lister les membres d’un projet.

En plus court : `bp projects members ls`.

```sh
bp projects members list [options] <projet>
```

| Option                 | Rôle                                                                                        |
| ---------------------- | ------------------------------------------------------------------------------------------- |
| `--limit, -L <nombre>` | affiche au plus ce nombre d’éléments (par défaut : 30)                                      |
| `--all`                | affiche tous les éléments, en récupérant toutes les pages                                   |
| `--admins`             | seulement les admins du projet                                                              |
| `--source <valeur>`    | seulement les propres membres du projet (project), ou ceux de son groupe (group)            |
| `--search, -s <mots>`  | seulement les membres dont les noms ou l’e-mail contiennent ces mots (3 caractères ou plus) |

## bp projects members add

Ajouter des membres à un projet.

```sh
bp projects members add [options] <projet> <membre>...
```

## bp projects members rm

Retirer des membres d’un projet ; ceux que donne son groupe restent.

En plus court : `bp projects members remove`.

```sh
bp projects members rm [options] <projet> <membre>...
```

## bp projects admins

Donner ou retirer le rôle d’admin d’un projet.

Donner le rôle d’admin rend d’abord le membre membre du projet si besoin ; le retirer le laisse membre. `bp p members ls` `--admins` les liste.

## bp projects admins add

Rendre des membres admins d’un projet.

```sh
bp projects admins add [options] <projet> <membre>...
```

## bp projects admins rm

Retirer le rôle d’admin à des membres d’un projet ; ils restent membres.

En plus court : `bp projects admins remove`.

```sh
bp projects admins rm [options] <projet> <membre>...
```

## bp projects activity

Afficher ce qui s’est passé dans un projet, le plus récent d’abord.

En plus court : `bp projects act`.

```sh
bp projects activity [options] <projet>
```

| Option                 | Rôle                                                                    |
| ---------------------- | ----------------------------------------------------------------------- |
| `--limit, -L <nombre>` | affiche au plus ce nombre d’éléments (par défaut : 30)                  |
| `--all`                | affiche tous les éléments, en récupérant toutes les pages               |
| `--since <moment>`     | seulement ce qui s’est passé depuis ce moment : 7j, hier, 2026-12-01... |
| `--subject <type>`     | seulement ce qui concerne ce type de chose : task, milestone, member... |

## bp projects boards

Gérer les tableaux d’un projet, et les afficher en kanban.

En plus court : `bp projects b`.

Un tableau est un kanban des tâches du projet : À faire (les tâches sans statut), ses colonnes de statuts, puis Terminées, avec des filtres sur les assignés, jalons, sprints et étiquettes. Les tableaux sont les miens, ou partagés avec chaque membre par un admin. Un tableau se désigne par son slug, son nom ou son id.

## bp projects boards list

Lister mes tableaux et les tableaux partagés d’un projet.

En plus court : `bp projects boards ls`.

```sh
bp projects boards list [options] <projet>
```

## bp projects boards show

Afficher un tableau en kanban : déplacer les cartes au clavier.

```sh
bp projects boards show [options] <projet> [tableau]
```

Sans tableau, montre toutes les tâches ouvertes du projet, À faire puis chaque statut puis Terminées. En mode interactif, les flèches choisissent une carte, avec Maj (ou H, J, K, L) elles la déplacent vers la colonne voisine ou dans la sienne, 1 à 9 la déplacent vers cette colonne, Entrée l’affiche, m en montre plus, r recharge. Sinon, liste les cartes colonne par colonne, `--limit` de chacune.

| Option                 | Rôle                                                      |
| ---------------------- | --------------------------------------------------------- |
| `--limit, -L <nombre>` | affiche au plus ce nombre d’éléments (par défaut : 30)    |
| `--all`                | affiche tous les éléments, en récupérant toutes les pages |

## bp projects boards create

Créer un tableau.

En plus court : `bp projects boards add`.

```sh
bp projects boards create [options] <projet> <nom>
```

Sans `--status`, le tableau a une colonne par statut. `--shared` le montre à chaque membre du projet : admins du projet seulement.

| Option                | Rôle                                                                                           |
| --------------------- | ---------------------------------------------------------------------------------------------- |
| `--shared`            | le montre à chaque membre du projet                                                            |
| `--status <statut>`   | une colonne de statut, répétable, dans l’ordre ; tous les statuts sans                         |
| `--todo`              | montre la colonne À faire en premier (`--todo=false` la cache)                                 |
| `--completed`         | montre la colonne Terminées en dernier                                                         |
| `--archived`          | montre aussi les tâches archivées                                                              |
| `--assignee <membre>` | seulement les tâches de ce membre, répétable                                                   |
| `--milestone <jalon>` | seulement les tâches de ce jalon, répétable                                                    |
| `--sprint <sprint>`   | seulement les tâches de ce sprint : un numéro, répétable, ou current                           |
| `--labels <filtre>`   | seulement les tâches qui répondent à ce filtre d’étiquettes : priority::high and not area::api |

## bp projects boards update

Modifier un tableau.

En plus court : `bp projects boards edit`.

```sh
bp projects boards update [options] <projet> <tableau>
```

Seules les options données changent ; une option de liste remplace la liste, none la vide (tous les statuts pour `--status`). Le propriétaire du tableau le modifie, ainsi que les admins du projet.

| Option                | Rôle                                                                                           |
| --------------------- | ---------------------------------------------------------------------------------------------- |
| `--name <nom>`        | son nouveau nom                                                                                |
| `--slug <slug>`       | son nouveau slug, unique dans le projet                                                        |
| `--shared`            | le montre à chaque membre du projet                                                            |
| `--status <statut>`   | une colonne de statut, répétable, dans l’ordre ; tous les statuts sans                         |
| `--todo`              | montre la colonne À faire en premier (`--todo=false` la cache)                                 |
| `--completed`         | montre la colonne Terminées en dernier                                                         |
| `--archived`          | montre aussi les tâches archivées                                                              |
| `--assignee <membre>` | seulement les tâches de ce membre, répétable                                                   |
| `--milestone <jalon>` | seulement les tâches de ce jalon, répétable                                                    |
| `--sprint <sprint>`   | seulement les tâches de ce sprint : un numéro, répétable, ou current                           |
| `--labels <filtre>`   | seulement les tâches qui répondent à ce filtre d’étiquettes : priority::high and not area::api |

## bp projects boards delete

Supprimer un tableau ; ses tâches restent.

En plus court : `bp projects boards rm`.

```sh
bp projects boards delete [options] <projet> <tableau>
```

## bp projects statuses

Gérer les statuts de tâche.

En plus court : `bp projects st`.

Une tâche sans statut est à faire. Chaque statut dit de quels statuts une tâche peut venir : `--from-todo` pour une tâche sans statut, `--after` pour les autres.

## bp projects statuses list

Lister les statuts de tâche.

En plus court : `bp projects statuses ls`.

```sh
bp projects statuses list [options] <projet>
```

## bp projects statuses add

Ajouter un statut de tâche.

En plus court : `bp projects statuses create`.

```sh
bp projects statuses add [options] <projet> <nom>
```

| Option              | Rôle                                                               |
| ------------------- | ------------------------------------------------------------------ |
| `--color <couleur>` | sa couleur, comme #0a6cb0 ; vide pour aucune                       |
| `--from-todo`       | une tâche sans statut peut y passer                                |
| `--after <statut>`  | un statut dont une tâche peut venir, répétable ; remplace la liste |

## bp projects statuses update

Modifier un statut de tâche.

En plus court : `bp projects statuses edit`.

```sh
bp projects statuses update [options] <projet> <statut>
```

| Option              | Rôle                                                               |
| ------------------- | ------------------------------------------------------------------ |
| `--name <nom>`      | le nouveau nom                                                     |
| `--color <couleur>` | sa couleur, comme #0a6cb0 ; vide pour aucune                       |
| `--from-todo`       | une tâche sans statut peut y passer                                |
| `--after <statut>`  | un statut dont une tâche peut venir, répétable ; remplace la liste |

## bp projects statuses rm

Supprimer un statut de tâche.

En plus court : `bp projects statuses remove`, `bp projects statuses delete`.

```sh
bp projects statuses rm [options] <projet> <statut>
```

## bp projects statuses inherit

Utiliser les statuts de tâche du groupe (on), ou une copie comme statuts propres du projet (off).

```sh
bp projects statuses inherit [options] <projet> <on|off>
```

Avec on, les propres statuts du projet disparaissent et ses tâches qui en ont un reviennent à faire : bp dit d’abord lesquels et demande (`--yes` en modes texte et JSON). Avec off, le projet garde une copie des statuts du groupe ; aucune tâche ne change. `--dry-run` ne fait que le dire.

| Option      | Rôle                                  |
| ----------- | ------------------------------------- |
| `--dry-run` | dire seulement ce que cela changerait |

## bp projects labels

Gérer les catégories de labels et leurs valeurs.

En plus court : `bp projects lb`.

Un label est une valeur d’une catégorie, écrit catégorie::valeur (priority::high). Une catégorie n’admet qu’une valeur par tâche, sauf avec `--multiple`. Un projet utilise aussi les catégories de son groupe.

## bp projects labels list

Lister les catégories de labels et leurs valeurs.

En plus court : `bp projects labels ls`.

```sh
bp projects labels list [options] <projet>
```

## bp projects labels add

Ajouter une catégorie de labels.

En plus court : `bp projects labels create`.

```sh
bp projects labels add [options] <projet> <nom> [valeur...]
```

| Option                        | Rôle                                                            |
| ----------------------------- | --------------------------------------------------------------- |
| `--short <nom>`               | un nom court de 1 à 5 caractères, affiché là où la place manque |
| `--color <couleur>`           | sa couleur, comme #0a6cb0                                       |
| `--description <description>` | sa description                                                  |
| `--multiple`                  | une tâche peut avoir plusieurs de ses valeurs                   |
| `--priority <priorité>`       | sa priorité, de 0 (affichée en premier) à 5 (en dernier)        |

## bp projects labels update

Modifier une catégorie de labels.

En plus court : `bp projects labels edit`.

```sh
bp projects labels update [options] <projet> <catégorie>
```

| Option                        | Rôle                                                            |
| ----------------------------- | --------------------------------------------------------------- |
| `--name <nom>`                | le nouveau nom                                                  |
| `--short <nom>`               | un nom court de 1 à 5 caractères, affiché là où la place manque |
| `--color <couleur>`           | sa couleur, comme #0a6cb0                                       |
| `--description <description>` | sa description                                                  |
| `--multiple`                  | une tâche peut avoir plusieurs de ses valeurs                   |
| `--priority <priorité>`       | sa priorité, de 0 (affichée en premier) à 5 (en dernier)        |

## bp projects labels rm

Supprimer une catégorie de labels et ses valeurs.

En plus court : `bp projects labels remove`, `bp projects labels delete`.

```sh
bp projects labels rm [options] <projet> <catégorie>
```

## bp projects labels values

Gérer les valeurs d’une catégorie de labels.

En plus court : `bp projects labels v`.

## bp projects labels values add

Ajouter une valeur à une catégorie de labels.

En plus court : `bp projects labels values create`.

```sh
bp projects labels values add [options] <projet> <catégorie> <valeur>
```

| Option                        | Rôle                                                            |
| ----------------------------- | --------------------------------------------------------------- |
| `--short <nom>`               | un nom court de 1 à 5 caractères, affiché là où la place manque |
| `--color <couleur>`           | sa couleur, comme #0a6cb0                                       |
| `--description <description>` | sa description                                                  |

## bp projects labels values update

Modifier ou déplacer une valeur d’une catégorie de labels.

En plus court : `bp projects labels values edit`.

```sh
bp projects labels values update [options] <projet> <catégorie> <valeur>
```

| Option                        | Rôle                                                            |
| ----------------------------- | --------------------------------------------------------------- |
| `--name <nom>`                | le nouveau nom                                                  |
| `--position <position>`       | sa nouvelle position dans la catégorie, à partir de 0           |
| `--short <nom>`               | un nom court de 1 à 5 caractères, affiché là où la place manque |
| `--color <couleur>`           | sa couleur, comme #0a6cb0                                       |
| `--description <description>` | sa description                                                  |

## bp projects labels values rm

Supprimer une valeur d’une catégorie de labels.

En plus court : `bp projects labels values remove`, `bp projects labels values delete`.

```sh
bp projects labels values rm [options] <projet> <catégorie> <valeur>
```

## bp projects read-first

Gérer les pages à lire d’abord d’un projet.

En plus court : `bp projects rf`.

Les pages à lire d’abord sont épinglées sur l’accueil du projet, dans l’ordre. pin prend des identifiants de page ; unpin et order prennent des pages épinglées par nom ou identifiant.

## bp projects read-first list

Lister les pages à lire d’abord, dans l’ordre.

En plus court : `bp projects read-first ls`.

```sh
bp projects read-first list [options] <projet>
```

## bp projects read-first pin

Épingler des pages à lire d’abord, après les autres.

```sh
bp projects read-first pin [options] <projet> <id de page>...
```

## bp projects read-first unpin

Désépingler des pages à lire d’abord.

```sh
bp projects read-first unpin [options] <projet> <page>...
```

## bp projects read-first order

Mettre des pages épinglées en premier, dans cet ordre ; les autres suivent.

```sh
bp projects read-first order [options] <projet> <page>...
```

## bp projects calendar

Afficher l’agenda d’un projet : échéances des tâches et jalons, et sprints.

En plus court : `bp projects cal`.

```sh
bp projects calendar [options] <projet>
```

| Option          | Rôle                                                                     |
| --------------- | ------------------------------------------------------------------------ |
| `--from <jour>` | à partir de ce jour : today (par défaut), 2026-12-01, -7d...             |
| `--to <jour>`   | jusqu’à ce jour, exclu : 30 jours après `--from` par défaut, 366 au plus |

## bp projects feed

Gérer le flux iCal de l’agenda d’un projet.

Une application d’agenda s’abonne à l’URL secrète du flux, donnée seulement quand le flux est créé : create en crée un nouveau et met fin à l’URL précédente ; revoke y met fin.

## bp projects feed show

Dire si le projet a un flux, et quand une application l’a lu pour la dernière fois.

```sh
bp projects feed show [options] <projet>
```

## bp projects feed create

Créer un flux et afficher son URL secrète, ce qui met fin à la précédente.

```sh
bp projects feed create [options] <projet>
```

## bp projects feed revoke

Mettre fin au flux : les applications abonnées ne reçoivent plus l’agenda.

```sh
bp projects feed revoke [options] <projet>
```
