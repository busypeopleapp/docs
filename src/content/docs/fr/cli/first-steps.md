---
title: Taper vos premières commandes
description: Comment une commande est construite, comment nommer une tâche ou une personne, écrire une date, et obtenir de l’aide.
sidebar: { order: 4 }
translationOf: '947446fdd6b7'
---

Toutes les commandes de `bp` sont construites de la même façon. Quand vous en connaissez une, vous devinez les autres.

## Comment une commande est construite

```sh
bp tasks create "Appeler le fleuriste" --due demain --assignee me
```

| Partie                       | Ce que c’est                                                                                                              |
| ---------------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| `bp`                         | L’application                                                                                                             |
| `tasks`                      | De quoi il s’agit : tâches (`tasks`), projets (`projects`), pages (`docs`), discussions (`chats`), événements (`events`)… |
| `create`                     | Que faire : lister (`list`), montrer (`show`), créer (`create`), modifier (`update`), supprimer (`delete`)…               |
| `"Appeler le fleuriste"`     | Sur quoi. Mettez un texte de plusieurs mots **entre guillemets droits**                                                   |
| `--due demain --assignee me` | Des **options**, dans n’importe quel ordre : elles commencent par deux tirets, et la plupart prennent une valeur          |

**Plus court :** beaucoup de noms ont une forme courte. `bp t ls` équivaut à `bp tasks list`, et `-a` à `--assignee`. Cette aide écrit les noms longs, plus faciles à lire. La [référence](../reference/) donne les courts.

## Obtenir de l’aide

Ajoutez `--help` à n’importe quelle commande, même incomplète :

```sh
bp --help                # tout ce que bp sait faire
bp tasks --help          # tout sur les tâches
bp tasks create --help   # cette commande et ses options
```

Vous pouvez aussi appuyer sur Tab, une fois la [complétion](../install/#laisser-tab-finir-vos-commandes) en place.

## Nommer les choses

| Chose              | Comment l’écrire                                                      | Exemple                                |
| ------------------ | --------------------------------------------------------------------- | -------------------------------------- |
| Tâche              | Son numéro                                                            | `124`                                  |
| Projet             | Son nom court dans l’adresse, que `bp projects list` montre sous SLUG | `portes-ouvertes`                      |
| Personne           | `me` (vous), son e-mail ou son nom                                    | `karim@example.com`, `"Karim Benali"`  |
| Page ou dossier    | Son chemin depuis le premier dossier, en majuscules ou non            | `"Fournisseurs/Liste des courses"`     |
| Canal ou groupe    | Son nom                                                               | `general`, `"Journée portes ouvertes"` |
| Discussion directe | `@` et l’e-mail de la personne                                        | `@karim@example.com`                   |
| Statut ou jalon    | Son nom                                                               | `"En cours"`                           |
| Étiquette          | Sa catégorie, `::`, sa valeur                                         | `priorité::haute`                      |
| Tout le reste      | Son identifiant (ID), un long numéro : voyez ci-dessous               |                                        |

**Pour voir les identifiants,** ajoutez `-n` à la liste : `bp -n reminders list`. Les listes en plein écran les cachent ou les coupent.

> [!TIP]
> N’écrivez pas `#124` sans guillemets : pour un terminal, `#` commence un commentaire, et ce qui suit est ignoré. `124` suffit.

## Écrire une date

Écrivez les dates en français ou en anglais, quelle que soit la langue de `bp` : `demain` ou `tomorrow`.

| Pour                                            | Vous pouvez écrire                                                                        |
| ----------------------------------------------- | ----------------------------------------------------------------------------------------- |
| Un jour : échéance d’une tâche, d’un jalon      | `2026-12-31`, `demain`, `vendredi`, `+3j` (dans trois jours), `+2w` (dans deux semaines)  |
| Un moment : événement, rappel, fin d’un sondage | `"demain 9h"`, `vendredi`, `"vendredi 14h30"`, `17:30`, `"dans 2h"`, `"2026-12-24 08:00"` |
| Depuis quand : messages, activité               | `2h`, `3j`, `7j`, `hier`, `lundi`, `2026-12-01`                                           |

Un nom de jour désigne le prochain, ou le dernier après « depuis ». Les semaines s’écrivent avec un `w`, comme en anglais : `+2w`, et non `2s`.

## Travailler en plein écran

Certaines commandes ouvrent une vue qui prend tout le terminal : le kanban, l’agenda, les discussions, et toute liste trop longue pour la fenêtre. Les touches sont affichées en bas. La plupart des vues ont celles-ci :

| Touche   | Effet                                                           |
| -------- | --------------------------------------------------------------- |
| ↑ et ↓   | Choisir une ligne                                               |
| Entrée   | L’ouvrir                                                        |
| `/`      | Ne garder que les lignes qui contiennent les mots tapés         |
| `s`, `r` | Dans une liste, trier par la colonne suivante, inverser l’ordre |
| `q`      | Quitter                                                         |

Vous préférez du texte simple, qui reste dans le terminal ? Ajoutez `-n` : `bp -n tasks mine`.

## Quand bp demande d’abord

Avant de supprimer quelque chose pour de bon, `bp` demande. Répondez `y` pour oui, ou ajoutez `--yes` pour le dire à l’avance.

## Essayez vous-même

1. Tapez `bp home`. Vous voyez ce qui vous attend.
2. Tapez `bp projects list --mine`, et notez le SLUG d’un projet.
3. Tapez `bp projects boards show` et ce nom. Son kanban s’ouvre. Appuyez sur `q` pour en sortir.
4. Créez un rappel que vous seul voyez : `bp reminders add "dans 2h" Boire un grand verre`.
5. Tapez `bp reminders list`. Votre rappel est là. Choisissez-le et appuyez sur `d` : il est fait, et ne sera pas envoyé. Appuyez sur `q` pour sortir.

## Aller plus loin

- **Voir plus de lignes :** les listes s’arrêtent à 30. Ajoutez `--limit 100`, ou `--all`.
- **Écrire un long texte :** `--editor` ouvre votre éditeur de texte. Enregistrez et fermez, et `bp` envoie le texte. Pour choisir l’éditeur, voyez [Les préférences](../preferences/).
- **Markdown :** les descriptions, les pages et les messages acceptent le [Markdown](../../documents/import-and-export/) : `**gras**`, `- [ ] une case à cocher`.
- **Rien sur la ligne de commande ?** Dans un terminal, beaucoup de commandes ouvrent un petit formulaire quand il manque ce dont elles ont besoin : essayez `bp events create`.
- **Langue :** `bp --lang en` donne l’anglais pour une commande. Sans cela, `bp` prend la langue de votre système.

## Et ensuite ?

- [Votre journée](../your-day/)
- [Les tâches et les projets](../projects-and-tasks/)
- [Toutes les commandes](../reference/)
