---
# Written by `pnpm commands` from the help of bp: don’t edit it.
title: 'bp events'
description: 'Les événements des calendriers, et mes invitations.'
editUrl: false
sidebar: { order: 24 }
translationOf: 'fd93bcedb7a1'
---

Les événements des calendriers, et mes invitations.

En plus court : `bp ev`.

Un événement est désigné par son id, que donnent `bp events ls` et la complétion. Les occurrences d’un événement qui se répète partagent son id : `--occurrence` en désigne une, par son jour.

| Commande                                          | Rôle                                                                          |
| ------------------------------------------------- | ----------------------------------------------------------------------------- |
| [`bp events list`](#bp-events-list)               | Lister les événements d’un calendrier, ou de tous ceux que j’affiche          |
| [`bp events show`](#bp-events-show)               | Afficher un événement, les personnes invitées et leurs réponses               |
| [`bp events create`](#bp-events-create)           | Créer un événement, et inviter des personnes                                  |
| [`bp events update`](#bp-events-update)           | Modifier un événement, ou une ou plusieurs de ses occurrences                 |
| [`bp events delete`](#bp-events-delete)           | Supprimer un événement, ou une ou plusieurs de ses occurrences                |
| [`bp events answer`](#bp-events-answer)           | Répondre à une invitation                                                     |
| [`bp events invitations`](#bp-events-invitations) | Lister les événements auxquels je suis invité et n’ai pas répondu             |
| [`bp events call`](#bp-events-call)               | Voir l’appel d’un événement, et le terminer                                   |
| [`bp events call show`](#bp-events-call-show)     | Dire où en est l’appel d’un événement, et qui y est                           |
| [`bp events call end`](#bp-events-call-end)       | Terminer l’appel d’un événement, pour tout le monde                           |
| [`bp events stream`](#bp-events-stream)           | Afficher les événements temps réel de l’espace de travail dès qu’ils arrivent |

## bp events list

Lister les événements d’un calendrier, ou de tous ceux que j’affiche.

En plus court : `bp events ls`.

```sh
bp events list [options] [calendrier]
```

Les 30 prochains jours sans `--from` ni `--to`. `bp calendar` les affiche en plein écran, `bp projects calendar` ceux d’un projet.

| Option          | Rôle                                                         |
| --------------- | ------------------------------------------------------------ |
| `--from <jour>` | à partir de ce jour : today (par défaut), 2026-12-01, -7d... |
| `--to <jour>`   | jusqu’à ce jour, exclu, 366 jours après `--from` au plus     |

## bp events show

Afficher un événement, les personnes invitées et leurs réponses.

```sh
bp events show [options] <événement>
```

Un événement qui se répète montre sa première occurrence et la prochaine ; `--occurrence` en montre une autre.

| Option                | Rôle                                                             |
| --------------------- | ---------------------------------------------------------------- |
| `--occurrence <jour>` | l’occurrence de ce jour : vendredi, 2026-12-24, 2026-12-24 09:00 |
| `--web, -W`           | l’ouvre dans le navigateur plutôt que de l’afficher              |

## bp events create

Créer un événement, et inviter des personnes.

En plus court : `bp events add`, `bp events new`.

```sh
bp events create [options] <titre>
```

`--start` est obligatoire ; l’événement dure une heure sans `--end` ni `--duration`. Un jour sans heure en fait un événement de toute la journée. Les personnes invitées reçoivent un e-mail.

| Option                      | Rôle                                                                                                                                   |
| --------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| `--calendar <calendrier>`   | l’ajoute à ce calendrier, sinon à mon calendrier par défaut                                                                            |
| `--attendee <personne>`     | invite cette personne, un membre ou une adresse e-mail ; répété pour plusieurs                                                         |
| `--start <moment>`          | commence à ce moment : demain 14:00, vendredi, 2026-12-24 09:00, dans 2h                                                               |
| `--end <moment>`            | finit à ce moment : 15:30, vendredi 18:00 ; le dernier jour pour un événement de jours entiers                                         |
| `--duration <temps>`        | dure ce temps, à la place de `--end` : 45m, 1h30m, 2d                                                                                  |
| `--all-day`                 | dure des jours entiers (=false : a des horaires)                                                                                       |
| `--repeat <règle>`          | se répète selon cette règle : daily, weekdays, weekly, monthly, yearly, none, ou une règle RFC 5545 (FREQ=WEEKLY;BYDAY=MO,WE;COUNT=10) |
| `--location <endroit>`      | a lieu à cet endroit                                                                                                                   |
| `--call`                    | a un appel, à rejoindre dans les applications (=false : aucun)                                                                         |
| `--busy`                    | me rend occupé, comme le font par défaut les événements avec des horaires (=false : je reste libre)                                    |
| `--private`                 | montre aux autres seulement quand je suis occupé (=false : son contenu aussi)                                                          |
| `--status <état>`           | est dans cet état : confirmed, tentative ou cancelled                                                                                  |
| `--body, -b <Markdown>`     | le texte, en Markdown                                                                                                                  |
| `--body-file, -F <fichier>` | lit le texte, en Markdown, dans ce fichier ; - lit l’entrée standard                                                                   |
| `--editor, -e`              | écrit le texte dans l’éditeur (`$VISUAL`, `$EDITOR` ou la préférence editor)                                                           |

## bp events update

Modifier un événement, ou une ou plusieurs de ses occurrences.

En plus court : `bp events edit`.

```sh
bp events update [options] <événement>
```

Seules les options données changent ; un texte vide l’efface. `--start` avec une heure seule garde le jour, avec un jour seul garde l’heure ; l’événement garde sa durée. D’un événement qui se répète, `--occurrence` modifie une occurrence, `--scope` all le tout : de nouveaux horaires ou une autre répétition oublient alors les occurrences modifiées ou supprimées à part. Les personnes invitées reçoivent un e-mail, et doivent répondre à nouveau quand l’horaire change.

| Option                         | Rôle                                                                                                                                   |
| ------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------- |
| `--occurrence <jour>`          | modifie l’occurrence de ce jour : vendredi, 2026-12-24, 2026-12-24 09:00                                                               |
| `--scope <quoi>`               | quoi d’un événement qui se répète : one (par défaut avec `--occurrence`), following (celle-là et les suivantes) ou all                 |
| `--title <titre>`              | son nouveau titre                                                                                                                      |
| `--attendee <personne>`        | invite aussi cette personne, un membre ou une adresse e-mail ; répété pour plusieurs                                                   |
| `--remove-attendee <personne>` | n’invite plus cette personne ; répété pour plusieurs                                                                                   |
| `--start <moment>`             | commence à ce moment : demain 14:00, vendredi, 2026-12-24 09:00, dans 2h                                                               |
| `--end <moment>`               | finit à ce moment : 15:30, vendredi 18:00 ; le dernier jour pour un événement de jours entiers                                         |
| `--duration <temps>`           | dure ce temps, à la place de `--end` : 45m, 1h30m, 2d                                                                                  |
| `--all-day`                    | dure des jours entiers (=false : a des horaires)                                                                                       |
| `--repeat <règle>`             | se répète selon cette règle : daily, weekdays, weekly, monthly, yearly, none, ou une règle RFC 5545 (FREQ=WEEKLY;BYDAY=MO,WE;COUNT=10) |
| `--location <endroit>`         | a lieu à cet endroit                                                                                                                   |
| `--call`                       | a un appel, à rejoindre dans les applications (=false : aucun)                                                                         |
| `--busy`                       | me rend occupé, comme le font par défaut les événements avec des horaires (=false : je reste libre)                                    |
| `--private`                    | montre aux autres seulement quand je suis occupé (=false : son contenu aussi)                                                          |
| `--status <état>`              | est dans cet état : confirmed, tentative ou cancelled                                                                                  |
| `--body, -b <Markdown>`        | le texte, en Markdown                                                                                                                  |
| `--body-file, -F <fichier>`    | lit le texte, en Markdown, dans ce fichier ; - lit l’entrée standard                                                                   |
| `--editor, -e`                 | écrit le texte dans l’éditeur (`$VISUAL`, `$EDITOR` ou la préférence editor)                                                           |

## bp events delete

Supprimer un événement, ou une ou plusieurs de ses occurrences.

En plus court : `bp events rm`.

```sh
bp events delete [options] <événement>
```

Les personnes invitées reçoivent un e-mail. Pour retirer une invitation de mon calendrier, `bp events answer` `--remove`. Demande d’abord (`--yes` dans les scripts).

| Option                | Rôle                                                                                                                   |
| --------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| `--occurrence <jour>` | supprime l’occurrence de ce jour : vendredi, 2026-12-24, 2026-12-24 09:00                                              |
| `--scope <quoi>`      | quoi d’un événement qui se répète : one (par défaut avec `--occurrence`), following (celle-là et les suivantes) ou all |

## bp events answer

Répondre à une invitation.

```sh
bp events answer [options] <événement> <yes|no|maybe>
```

Pour un événement qui se répète, la réponse vaut pour toutes ses occurrences, ou pour celle que désigne `--occurrence`. L’organisateur en est informé.

| Option                | Rôle                                                                                   |
| --------------------- | -------------------------------------------------------------------------------------- |
| `--occurrence <jour>` | répond pour l’occurrence de ce jour seulement : vendredi, 2026-12-24, 2026-12-24 09:00 |
| `--comment <note>`    | ajoute une note pour l’organisateur, de 500 caractères au plus                         |
| `--remove`            | avec no : retire aussi l’événement de mon calendrier                                   |

## bp events invitations

Lister les événements auxquels je suis invité et n’ai pas répondu.

En plus court : `bp events inv`.

```sh
bp events invitations [options]
```

Celles de l’année à venir sans `--from` ni `--to` ; un événement qui se répète apparaît une fois, à sa prochaine occurrence avec cette réponse. En mode interactif, y, m et n répondent oui, peut-être ou non à tout l’événement sélectionné.

| Option               | Rôle                                                         |
| -------------------- | ------------------------------------------------------------ |
| `--from <jour>`      | à partir de ce jour : today (par défaut), 2026-12-01, -7d... |
| `--to <jour>`        | jusqu’à ce jour, exclu, 366 jours après `--from` au plus     |
| `--answer <réponse>` | plutôt celles avec cette réponse : yes, no, maybe, ou any    |

## bp events call

Voir l’appel d’un événement, et le terminer.

Pour son organisateur et les personnes invitées. Il se démarre et se rejoint dans les applications : `bp events show` `--web` y ouvre l’événement.

## bp events call show

Dire où en est l’appel d’un événement, et qui y est.

```sh
bp events call show [options] <événement>
```

| Option                | Rôle                                                                                             |
| --------------------- | ------------------------------------------------------------------------------------------------ |
| `--occurrence <jour>` | l’appel de l’occurrence de ce jour : vendredi, 2026-12-24 ; sinon celle en cours ou la prochaine |

## bp events call end

Terminer l’appel d’un événement, pour tout le monde.

```sh
bp events call end [options] <événement>
```

Pour la personne qui l’a démarré et l’organisateur de l’événement. Demande d’abord (`--yes` dans les scripts).

| Option                | Rôle                                                                                             |
| --------------------- | ------------------------------------------------------------------------------------------------ |
| `--occurrence <jour>` | l’appel de l’occurrence de ce jour : vendredi, 2026-12-24 ; sinon celle en cours ou la prochaine |

## bp events stream

Afficher les événements temps réel de l’espace de travail dès qu’ils arrivent.

En plus court : `bp events watch`.

```sh
bp events stream [options]
```

Pour les scripts et le débogage, jusqu’à Ctrl+C : ce que reçoivent les applications quand quelque chose change, pas seulement dans les calendriers. Les événements portent surtout des identifiants, à lire par l’API (`bp api`). Avec `--jsonl`, un objet JSON par ligne. Le serveur envoie un événement une seule fois : ceux d’une connexion perdue manquent, ce qui est dit sur stderr. `--kind` prend un type (project.event) ou le début de plusieurs (document), et peut être répété.

| Option          | Rôle                                |
| --------------- | ----------------------------------- |
| `--kind <type>` | seulement les événements de ce type |
