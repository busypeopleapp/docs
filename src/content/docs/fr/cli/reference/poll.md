---
# Written by `pnpm commands` from the help of bp: don’t edit it.
title: 'bp poll'
description: 'Créer des sondages dans les discussions, y voter et les clore.'
editUrl: false
sidebar: { order: 20 }
translationOf: '3e496283e94a'
---

Créer des sondages dans les discussions, y voter et les clore.

Une discussion se nomme comme dans `bp chats` : general, ch:general, le numéro de la tâche d’un sujet, ou son id. Un sondage est un message de sa discussion, désigné par son numéro, que montre `bp messages ls`, ou par son id ; ses options, par leur texte ou leur numéro.

| Commande                                    | Rôle                                                               |
| ------------------------------------------- | ------------------------------------------------------------------ |
| [`bp poll create`](#bp-poll-create)         | Créer un sondage dans une discussion                               |
| [`bp poll show`](#bp-poll-show)             | Afficher un sondage : ses options, leurs votes et qui les a donnés |
| [`bp poll vote`](#bp-poll-vote)             | Voter à un sondage, à la place de mes votes précédents             |
| [`bp poll retract`](#bp-poll-retract)       | Retirer mes votes d’un sondage                                     |
| [`bp poll add-option`](#bp-poll-add-option) | Ajouter une option à un sondage dont l’auteur le permet            |
| [`bp poll close`](#bp-poll-close)           | Clore un sondage : plus personne n’y vote                          |

## bp poll create

Créer un sondage dans une discussion.

En plus court : `bp poll new`.

```sh
bp poll create [options] <discussion> <question...>
```

Un sondage a de 2 à 20 options, un `--option` pour chacune. En mode interactif, `bp poll create` seul demande tout. @ada@example.com et @"Ada Lovelace" mentionnent un membre dans la question.

| Option                   | Rôle                                                                                                       |
| ------------------------ | ---------------------------------------------------------------------------------------------------------- |
| `--option, -o <option>`  | une option à choisir (répétez-la)                                                                          |
| `--multiple, -m`         | permet de choisir plusieurs options                                                                        |
| `--anonymous`            | masque qui a voté                                                                                          |
| `--open-options`         | laisse ceux qui répondent ajouter des options                                                              |
| `--closes <moment>`      | clôt le sondage à ce moment : dans 2h, demain 9:00, 2026-12-24 08:00, ou à la fin d’un jour comme vendredi |
| `--thread, -t <message>` | le publie dans le fil de ce message : son numéro ou son id                                                 |

## bp poll show

Afficher un sondage : ses options, leurs votes et qui les a donnés.

En plus court : `bp poll s`.

```sh
bp poll show [options] <discussion> <sondage>
```

✓ marque ce que j’ai choisi. Un sondage anonyme ne dit pas qui a voté.

## bp poll vote

Voter à un sondage, à la place de mes votes précédents.

En plus court : `bp poll v`.

```sh
bp poll vote [options] <discussion> <sondage> [option...]
```

Une option est son texte, ou son numéro que donne `bp poll show` ; plusieurs seulement si le sondage le permet. Sans option, bp demande en mode interactif.

## bp poll retract

Retirer mes votes d’un sondage.

```sh
bp poll retract [options] <discussion> <sondage>
```

## bp poll add-option

Ajouter une option à un sondage dont l’auteur le permet.

En plus court : `bp poll add`.

```sh
bp poll add-option [options] <discussion> <sondage> <texte...>
```

L’option va à la fin ; l’ajouter ne vote pas pour elle.

## bp poll close

Clore un sondage : plus personne n’y vote.

```sh
bp poll close [options] <discussion> <sondage>
```

Le vôtre, ou celui de n’importe qui pour un admin du canal ou de l’espace de travail. Il ne peut pas être rouvert.
