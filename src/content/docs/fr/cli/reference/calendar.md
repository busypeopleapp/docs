---
# Written by `pnpm commands` from the help of bp: don’t edit it.
title: 'bp calendar'
description: 'Mon agenda, et les calendriers.'
editUrl: false
sidebar: { order: 23 }
translationOf: '30250d6b0079'
---

Mon agenda, et les calendriers.

En plus court : `bp cal`.

```sh
bp calendar [options] [commande [options de la commande]]
```

Sans sous-commande, les événements de mes calendriers cette semaine, sauf ceux que je masque : en plein écran en mode interactif, où d, w et m affichent un jour, une semaine ou un mois, n et p le suivant et le précédent, t aujourd’hui, et Entrée un événement. Un calendrier est désigné par son nom, son id, ou default pour celui par défaut.

| Option          | Rôle                                                                        |
| --------------- | --------------------------------------------------------------------------- |
| `--day`         | affiche un jour                                                             |
| `--week`        | affiche une semaine, à partir du lundi (par défaut)                         |
| `--month`       | affiche un mois                                                             |
| `--date <jour>` | celui de ce jour : today (par défaut), demain, vendredi, 2026-12-24, +2w... |

| Commande                                                                | Rôle                                                                                                   |
| ----------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| [`bp calendar list`](#bp-calendar-list)                                 | Lister mes calendriers et ceux auxquels je suis abonné, ou ceux auxquels s’abonner                     |
| [`bp calendar show`](#bp-calendar-show)                                 | Afficher un calendrier, celui par défaut sans nom                                                      |
| [`bp calendar create`](#bp-calendar-create)                             | Créer un calendrier à moi, ou un calendrier partagé                                                    |
| [`bp calendar update`](#bp-calendar-update)                             | Modifier un calendrier, pour tout le monde                                                             |
| [`bp calendar delete`](#bp-calendar-delete)                             | Supprimer un calendrier, avec ses événements                                                           |
| [`bp calendar display`](#bp-calendar-display)                           | Afficher un calendrier dans mes vues, dans une couleur à moi si je veux                                |
| [`bp calendar hide`](#bp-calendar-hide)                                 | Masquer un calendrier de mes vues ; il reste dans ma liste                                             |
| [`bp calendar subscribe`](#bp-calendar-subscribe)                       | Ajouter à ma liste un calendrier partagé, ou celui d’un autre membre                                   |
| [`bp calendar unsubscribe`](#bp-calendar-unsubscribe)                   | Retirer un calendrier de ma liste                                                                      |
| [`bp calendar feed`](#bp-calendar-feed)                                 | Gérer le flux iCal d’un calendrier                                                                     |
| [`bp calendar feed show`](#bp-calendar-feed-show)                       | Dire si le calendrier a un flux, et quand une application l’a lu pour la dernière fois                 |
| [`bp calendar feed create`](#bp-calendar-feed-create)                   | Créer un flux et afficher son URL secrète, ce qui met fin à la précédente                              |
| [`bp calendar feed revoke`](#bp-calendar-feed-revoke)                   | Mettre fin au flux : les applications abonnées ne reçoivent plus l’agenda                              |
| [`bp calendar stats`](#bp-calendar-stats)                               | Compter le temps que prennent mes événements, par jour ou par mois                                     |
| [`bp calendar free`](#bp-calendar-free)                                 | Trouver le prochain moment où un membre et moi sommes libres                                           |
| [`bp calendar app-passwords`](#bp-calendar-app-passwords)               | Gérer les mots de passe des applications d’agenda qui lisent mes calendriers (CalDAV)                  |
| [`bp calendar app-passwords list`](#bp-calendar-app-passwords-list)     | Lister mes mots de passe d’application, les plus anciens d’abord, sans les mots de passe               |
| [`bp calendar app-passwords add`](#bp-calendar-app-passwords-add)       | Créer un mot de passe d’application, et l’afficher avec ce que l’application demande                   |
| [`bp calendar app-passwords revoke`](#bp-calendar-app-passwords-revoke) | Révoquer un mot de passe d’application : les applications qui l’utilisent ne peuvent plus se connecter |

## bp calendar list

Lister mes calendriers et ceux auxquels je suis abonné, ou ceux auxquels s’abonner.

En plus court : `bp calendar ls`.

```sh
bp calendar list [options]
```

| Option              | Rôle                                                       |
| ------------------- | ---------------------------------------------------------- |
| `--shared`          | liste tous les calendriers partagés de l’espace de travail |
| `--member <membre>` | liste les calendriers de ce membre                         |

## bp calendar show

Afficher un calendrier, celui par défaut sans nom.

```sh
bp calendar show [options] [calendrier]
```

## bp calendar create

Créer un calendrier à moi, ou un calendrier partagé.

En plus court : `bp calendar new`.

```sh
bp calendar create [options] <nom>
```

Un calendrier à moi est privé sauf si `--visibility` dit le contraire ; 10 au plus, celui par défaut compris. `--shared` en crée un de l’espace de travail, public par défaut, comme celui d’une salle de réunion : réservé aux admins de l’espace de travail.

| Option                        | Rôle                                                                                                  |
| ----------------------------- | ----------------------------------------------------------------------------------------------------- |
| `--shared`                    | crée un calendrier partagé de l’espace de travail                                                     |
| `--description <description>` | sa description, jusqu’à 1000 caractères                                                               |
| `--color <couleur>`           | sa couleur, comme #0a6cb0                                                                             |
| `--visibility <qui>`          | qui lit ses événements : public (tous les membres) ou private (les autres voient quand il est occupé) |
| `--members-can-edit`          | partagé : laisse tous les membres modifier ses événements (=false : ne le permet plus)                |
| `--no-overlap`                | partagé : refuse les événements occupés qui se chevauchent (=false : ne les refuse plus)              |

## bp calendar update

Modifier un calendrier, pour tout le monde.

En plus court : `bp calendar edit`.

```sh
bp calendar update [options] <calendrier>
```

Seules les options données changent ; un texte vide l’efface. Pour mes calendriers, et les calendriers partagés pour les admins de l’espace de travail. `bp calendar display` `--color` change une couleur pour moi seulement.

| Option                        | Rôle                                                                                                  |
| ----------------------------- | ----------------------------------------------------------------------------------------------------- |
| `--name <nom>`                | son nouveau nom                                                                                       |
| `--description <description>` | sa description, jusqu’à 1000 caractères                                                               |
| `--color <couleur>`           | sa couleur, comme #0a6cb0                                                                             |
| `--visibility <qui>`          | qui lit ses événements : public (tous les membres) ou private (les autres voient quand il est occupé) |
| `--members-can-edit`          | partagé : laisse tous les membres modifier ses événements (=false : ne le permet plus)                |
| `--no-overlap`                | partagé : refuse les événements occupés qui se chevauchent (=false : ne les refuse plus)              |

## bp calendar delete

Supprimer un calendrier, avec ses événements.

En plus court : `bp calendar rm`.

```sh
bp calendar delete [options] <calendrier>
```

Mon calendrier par défaut ne peut pas être supprimé. Demande d’abord (`--yes` dans les scripts).

## bp calendar display

Afficher un calendrier dans mes vues, dans une couleur à moi si je veux.

```sh
bp calendar display [options] <calendrier>
```

S’il n’est pas dans ma liste, il y est ajouté.

| Option              | Rôle                                                                                        |
| ------------------- | ------------------------------------------------------------------------------------------- |
| `--color <couleur>` | l’affiche dans cette couleur pour moi seulement, comme #0a6cb0 ; vide : celle du calendrier |

## bp calendar hide

Masquer un calendrier de mes vues ; il reste dans ma liste.

```sh
bp calendar hide [options] <calendrier>
```

## bp calendar subscribe

Ajouter à ma liste un calendrier partagé, ou celui d’un autre membre.

```sh
bp calendar subscribe [options] <calendrier>
```

Un calendrier partagé par son nom ; celui d’un autre membre par son id, que donne `bp calendar ls` `--member`.

## bp calendar unsubscribe

Retirer un calendrier de ma liste.

```sh
bp calendar unsubscribe [options] <calendrier>
```

La couleur que je lui ai donnée part aussi. Mes propres calendriers restent, comme les calendriers partagés que je gère : masquez-les plutôt.

## bp calendar feed

Gérer le flux iCal d’un calendrier.

Une application d’agenda s’abonne à l’URL secrète du flux, donnée seulement quand le flux est créé : create en crée un nouveau et met fin à l’URL précédente ; revoke y met fin.

## bp calendar feed show

Dire si le calendrier a un flux, et quand une application l’a lu pour la dernière fois.

```sh
bp calendar feed show [options] <calendrier>
```

## bp calendar feed create

Créer un flux et afficher son URL secrète, ce qui met fin à la précédente.

```sh
bp calendar feed create [options] <calendrier>
```

## bp calendar feed revoke

Mettre fin au flux : les applications abonnées ne reçoivent plus l’agenda.

```sh
bp calendar feed revoke [options] <calendrier>
```

## bp calendar stats

Compter le temps que prennent mes événements, par jour ou par mois.

```sh
bp calendar stats [options]
```

Celui de cette semaine, par jour ; `--month` et `--year` comptent un mois ou une année entière. Compte les événements de mes propres calendriers et les invitations acceptées ou auxquelles j’ai répondu peut-être ; le temps est celui des événements occupés qui ont des horaires, une seule fois quand ils se chevauchent.

| Option          | Rôle                                                                        |
| --------------- | --------------------------------------------------------------------------- |
| `--week`        | compte une semaine, à partir du lundi (par défaut)                          |
| `--month`       | compte un mois                                                              |
| `--year`        | compte une année                                                            |
| `--date <jour>` | celui de ce jour : today (par défaut), demain, vendredi, 2026-12-24, +2w... |

## bp calendar free

Trouver le prochain moment où un membre et moi sommes libres.

```sh
bp calendar free [options] <membre>
```

Pendant les heures de travail de l’espace de travail et dans les 30 prochains jours ; me trouve quand je suis libre. Code de sortie 4 quand il n’y en a pas.

| Option               | Rôle                                                                                               |
| -------------------- | -------------------------------------------------------------------------------------------------- |
| `--duration <durée>` | pour cette durée : 30m, 1h30m, jusqu’à 24h ; le réglage de l’espace de travail par défaut          |
| `--after <moment>`   | à partir de ce moment : maintenant (par défaut), dans 2h, demain, vendredi 14:00, 2026-12-24 08:00 |

## bp calendar app-passwords

Gérer les mots de passe des applications d’agenda qui lisent mes calendriers (CalDAV).

Une application se connecte avec mon email et un de ces mots de passe, et lit, sans les modifier, mes calendriers, les calendriers partagés de ma liste et ceux de mes projets. 20 au plus.

## bp calendar app-passwords list

Lister mes mots de passe d’application, les plus anciens d’abord, sans les mots de passe.

En plus court : `bp calendar app-passwords ls`.

```sh
bp calendar app-passwords list [options]
```

## bp calendar app-passwords add

Créer un mot de passe d’application, et l’afficher avec ce que l’application demande.

```sh
bp calendar app-passwords add [options] <nom>
```

Donnez-lui le nom de l’application ou de l’appareil. Le mot de passe n’est affiché que maintenant.

## bp calendar app-passwords revoke

Révoquer un mot de passe d’application : les applications qui l’utilisent ne peuvent plus se connecter.

En plus court : `bp calendar app-passwords rm`.

```sh
bp calendar app-passwords revoke [options] <nom>
```

Par son nom ou son id. Demande d’abord (`--yes` dans les scripts).
