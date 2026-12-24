---
title: Les tâches et les projets avec bp
description: Lister, créer et déplacer des tâches depuis le terminal, utiliser le kanban, et en changer plusieurs à la fois.
sidebar: { order: 6 }
translationOf: 'a338ca23c21d'
---

Une [**tâche**](../../start/glossary/#tache) est une chose à faire. Un [**projet**](../../start/glossary/#projet) réunit les tâches d’un même but, et les personnes qui y travaillent.

## Choisir votre projet une fois

La plupart des commandes ont besoin de connaître le projet. Dites-le à chaque fois avec `--project portes-ouvertes`, ou une fois pour toutes :

```sh
bp config set default-project portes-ouvertes
```

Les exemples ci-dessous supposent que vous l’avez fait.

## Voir les tâches

```sh
bp tasks mine                                   # les vôtres, dans tous les projets
bp tasks list                                   # celles du projet
bp tasks list --assignee karim@example.com      # celles de Karim
bp tasks list --status "En cours" --label priorité::haute
bp tasks list --due-before +7j                  # à rendre d’ici une semaine
bp tasks show 6 --comments                      # l’une d’elles, avec ses commentaires
```

Les options s’ajoutent : une tâche doit répondre à toutes. Les tâches terminées sont laissées de côté, sauf avec `--completed`.

## Créer et modifier une tâche

```sh
bp tasks create "Appeler le fleuriste" --due demain --assignee me --label priorité::haute
```

```text
tâche #17 créée : Appeler le fleuriste
```

`17` est son numéro : il vous le faut pour tout le reste.

| Vous voulez                        | Tapez                                                         |
| ---------------------------------- | ------------------------------------------------------------- |
| La modifier                        | `bp tasks update 17 --due +2w --add-label sujet::repas`       |
| Écrire sa description              | `bp tasks update 17 --editor`                                 |
| La confier à quelqu’un d’autre     | `bp tasks update 17 --assignee zoe@example.com`               |
| Enlever son échéance               | `bp tasks update 17 --due none`                               |
| Ajouter une sous-tâche             | `bp tasks create "Choisir les fleurs" --parent 17`            |
| La commenter                       | `bp tasks comment 17 --body "Demander une livraison"`         |
| La passer à un autre statut        | `bp tasks move 17 --status "En cours"`                        |
| La terminer                        | `bp tasks done 17`, et `undone` pour revenir en arrière       |
| La fermer sans la terminer         | `bp tasks close 17`, et `reopen` pour revenir en arrière      |
| La ranger                          | `bp tasks archive 17`, et `unarchive` pour revenir en arrière |
| La supprimer, avec ses sous-tâches | `bp tasks delete 17` : c’est irréversible                     |

## Utiliser le kanban

Un [**kanban**](../../start/glossary/#kanban) montre les tâches comme des cartes, en colonnes : une pour chaque étape du travail.

```sh
bp projects boards show portes-ouvertes
```

![Le kanban du projet Portes ouvertes dans un terminal : colonnes À faire, En cours, À vérifier et Prêt, et les touches en bas.](../../../../assets/screenshots/fr/cli/board-light.webp)
![Le kanban du projet Portes ouvertes dans un terminal : colonnes À faire, En cours, À vérifier et Prêt, et les touches en bas.](../../../../assets/screenshots/fr/cli/board-dark.webp)

| Touche            | Effet                                                                  |
| ----------------- | ---------------------------------------------------------------------- |
| Flèches           | Choisir une carte                                                      |
| Maj et une flèche | Déplacer la carte : dans la colonne voisine, ou vers le haut et le bas |
| `1` à `9`         | Envoyer la carte dans cette colonne                                    |
| Entrée            | Ouvrir la tâche                                                        |
| `m`               | Montrer plus de cartes                                                 |
| `q`               | Quitter                                                                |

Un [tableau](../../projects/kanban-and-boards/) est un kanban avec ses propres colonnes et filtres. Celui-ci montre seulement vos tâches du sprint en cours :

```sh
bp projects boards create portes-ouvertes "Ma semaine" --assignee me --sprint current
bp projects boards show portes-ouvertes "Ma semaine"
```

Vous seul le voyez, sauf si un administrateur du projet ajoute `--shared`.

## Changer plusieurs tâches à la fois

```sh
bp tasks batch 14 15 16 --due +2w --assignee zoe@example.com
bp tasks done 14 15 16
```

`batch` change l’assignation, l’échéance, le jalon et le sprint. `done`, `close` et `archive` prennent aussi plusieurs numéros.

## Suivre un projet

```sh
bp projects list --mine                          # vos projets
bp projects show portes-ouvertes                 # l’un d’eux, en bref
bp projects activity portes-ouvertes --since 7j  # ce qui s’est passé cette semaine
bp milestones list                               # ses jalons
bp sprints show                                  # le sprint en cours et ses tâches
bp projects calendar portes-ouvertes             # ses dates
```

## Préparer un projet

```sh
bp projects create "Salon du livre" --member karim@example.com --milestones
bp projects members add salon-du-livre zoe@example.com
bp projects statuses add salon-du-livre "À vérifier" --from-todo
bp projects labels add salon-du-livre priorité haute basse
bp milestones create "Ouverture des portes" --due 2027-06-14 --project salon-du-livre
```

Comme dans l’application web, il faut un droit pour créer un projet : voyez [Créer un projet](../../projects/create-a-project/).

## Un exemple

Chaque lundi, Alice prépare la semaine des portes ouvertes. Elle liste ce qui est en retard avec `bp tasks list --due-before today`. Trois tâches peuvent attendre : `bp tasks batch 14 15 16 --due +1w`. Elle ouvre ensuite le kanban, et envoie deux cartes dans **En cours** avec la touche `2`. Une minute a suffi, sans un clic.

## Essayez vous-même

1. Créez une tâche pour vous : `bp tasks create "Essayer bp" --assignee me --due demain`. Les autres membres du projet peuvent la voir.
2. Notez son numéro, et tapez `bp tasks mine` : elle est là.
3. Ouvrez le kanban, choisissez la carte, et déplacez-la avec Maj et les flèches.
4. Supprimez-la : `bp tasks delete` et son numéro, puis `y`.

## Aller plus loin

- **Filtrer par étiquettes :** `--labels "priorité::haute and not sujet::[repas, salles]"`. Les règles sont celles des [filtres](../../projects/filter-tasks/).
- **Sans statut :** `--status todo` trouve les tâches qui n’en ont pas, et `--assignee none` celles que personne n’a.
- **Passages autorisés :** un [statut](../../projects/task-statuses/) dit depuis quels autres une tâche peut venir. `bp` refuse le reste, comme l’application web.
- **Déplacer un projet** dans un autre groupe se fait avec `bp projects move` : ajoutez `--dry-run` pour lire ce qui changerait, sans rien changer.

## Et ensuite ?

- [Utiliser bp dans des scripts](../scripts/)
- Référence : [`bp tasks`](../reference/tasks/), [`bp projects`](../reference/projects/), [`bp milestones`](../reference/milestones/), [`bp sprints`](../reference/sprints/), [`bp project-groups`](../reference/project-groups/)
