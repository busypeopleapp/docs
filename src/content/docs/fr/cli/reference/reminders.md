---
# Written by `pnpm commands` from the help of bp: don’t edit it.
title: 'bp reminders'
description: 'Mes rappels, et ceux que j’ai posés pour d’autres.'
editUrl: false
sidebar: { order: 6 }
translationOf: '8d3f0addf3a3'
---

Mes rappels, et ceux que j’ai posés pour d’autres.

En plus court : `bp rem`.

```sh
bp reminders [options] [commande [options de la commande]]
```

Les dates des pages que je vois qui demandent un rappel, les premières dates de mes cases à cocher, les rappels posés depuis les discussions (/remindme, ou par d’autres pour moi) et ceux posés seuls. En mode interactif, une vue de ceux en retard et à venir (ou du `--state` donné) : f choisit les états, d marque comme fait ou non, o désactive ou réactive, Entrée ouvre la page.

| Option                 | Rôle                                                                                                                   |
| ---------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| `--state <états>`      | seulement les rappels dans ces états : overdue, upcoming, done, sent ou disabled (répété, ou séparés par des virgules) |
| `--limit, -L <nombre>` | affiche au plus ce nombre d’éléments (par défaut : 30)                                                                 |
| `--all`                | affiche tous les éléments, en récupérant toutes les pages                                                              |

| Commande                                      | Rôle                                                            |
| --------------------------------------------- | --------------------------------------------------------------- |
| [`bp reminders list`](#bp-reminders-list)     | Lister mes rappels, par échéance                                |
| [`bp reminders count`](#bp-reminders-count)   | Compter mes rappels                                             |
| [`bp reminders add`](#bp-reminders-add)       | Poser un rappel, pour moi ou pour un autre membre               |
| [`bp reminders done`](#bp-reminders-done)     | Marquer un rappel comme fait, pour qu’il ne soit pas envoyé     |
| [`bp reminders off`](#bp-reminders-off)       | Désactiver un rappel avant son envoi                            |
| [`bp reminders others`](#bp-reminders-others) | Lister les rappels que j’ai posés pour d’autres, par échéance   |
| [`bp reminders cancel`](#bp-reminders-cancel) | Annuler un rappel que j’ai posé pour quelqu’un, avant son envoi |

## bp reminders list

Lister mes rappels, par échéance.

En plus court : `bp reminders ls`.

```sh
bp reminders list [options]
```

Les dates des pages que je vois qui demandent un rappel, les premières dates de mes cases à cocher, les rappels posés depuis les discussions (/remindme, ou par d’autres pour moi) et ceux posés seuls. En mode interactif, une vue de ceux en retard et à venir (ou du `--state` donné) : f choisit les états, d marque comme fait ou non, o désactive ou réactive, Entrée ouvre la page.

| Option                 | Rôle                                                                                                                   |
| ---------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| `--state <états>`      | seulement les rappels dans ces états : overdue, upcoming, done, sent ou disabled (répété, ou séparés par des virgules) |
| `--limit, -L <nombre>` | affiche au plus ce nombre d’éléments (par défaut : 30)                                                                 |
| `--all`                | affiche tous les éléments, en récupérant toutes les pages                                                              |

## bp reminders count

Compter mes rappels.

```sh
bp reminders count [options]
```

| Option            | Rôle                                                                                                                   |
| ----------------- | ---------------------------------------------------------------------------------------------------------------------- |
| `--state <états>` | seulement les rappels dans ces états : overdue, upcoming, done, sent ou disabled (répété, ou séparés par des virgules) |

## bp reminders add

Poser un rappel, pour moi ou pour un autre membre.

En plus court : `bp reminders set`.

```sh
bp reminders add [options] <quand> [note...]
```

quand est dans 2h, demain 9:00, vendredi, 17:30 ou 2026-12-24 08:00 ; un jour sans heure rappelle à 9:00. Sans `--chat`, le rappel est seul et a besoin d’une note.

| Option                | Rôle                                                                      |
| --------------------- | ------------------------------------------------------------------------- |
| `--for <membre>`      | le membre à qui rappeler, moi sans                                        |
| `--chat <discussion>` | la discussion d’où il est créé, que lit le membre à qui il s’adresse      |
| `--message <message>` | le message de la discussion dont il parle : son numéro ou son identifiant |
| `--tz <fuseau>`       | le fuseau horaire de quand (IANA, Europe/Paris), le local sans            |

## bp reminders done

Marquer un rappel comme fait, pour qu’il ne soit pas envoyé.

```sh
bp reminders done [options] <id de rappel>
```

Le rappel d’une case à cocher est fait avec elle : cochez-la dans sa page, ou terminez sa tâche.

| Option   | Rôle                     |
| -------- | ------------------------ |
| `--undo` | le marque comme non fait |

## bp reminders off

Désactiver un rappel avant son envoi.

```sh
bp reminders off [options] <id de rappel>
```

| Option   | Rôle        |
| -------- | ----------- |
| `--undo` | le réactive |

## bp reminders others

Lister les rappels que j’ai posés pour d’autres, par échéance.

```sh
bp reminders others [options]
```

| Option                 | Rôle                                                      |
| ---------------------- | --------------------------------------------------------- |
| `--limit, -L <nombre>` | affiche au plus ce nombre d’éléments (par défaut : 30)    |
| `--all`                | affiche tous les éléments, en récupérant toutes les pages |

## bp reminders cancel

Annuler un rappel que j’ai posé pour quelqu’un, avant son envoi.

```sh
bp reminders cancel [options] <id de rappel>
```
