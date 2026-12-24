---
# Written by `pnpm commands` from the help of bp: don’t edit it.
title: 'bp messages'
description: 'Lire, suivre, envoyer et chercher les messages des discussions.'
editUrl: false
sidebar: { order: 19 }
translationOf: 'e26339e8e17a'
---

Lire, suivre, envoyer et chercher les messages des discussions.

En plus court : `bp msg`.

Une discussion se désigne comme dans `bp chats` : general, ch:general, le numéro de la tâche d’un sujet, ou son identifiant. Un message se désigne par son numéro dans la discussion, celui qu’affiche `bp messages ls`, ou par son identifiant. Les messages des discussions privées (discussions directes, groupes, canaux privés) sont chiffrés de bout en bout : cette machine les lit une fois qu’elle est un de mes appareils, voir `bp e2ee`.

| Commande                                      | Rôle                                                                               |
| --------------------------------------------- | ---------------------------------------------------------------------------------- |
| [`bp messages list`](#bp-messages-list)       | Lister les derniers messages d’une discussion, du plus ancien au plus récent       |
| [`bp messages send`](#bp-messages-send)       | Envoyer un message dans une discussion, avec des fichiers                          |
| [`bp messages edit`](#bp-messages-edit)       | Modifier un de vos messages                                                        |
| [`bp messages delete`](#bp-messages-delete)   | Supprimer un message                                                               |
| [`bp messages history`](#bp-messages-history) | Afficher les textes précédents d’un message                                        |
| [`bp messages react`](#bp-messages-react)     | Réagir à un message avec un emoji : un emoji, ou le :code: d’un emoji personnalisé |
| [`bp messages unreact`](#bp-messages-unreact) | Retirer une de vos réactions d’un message                                          |
| [`bp messages pin`](#bp-messages-pin)         | Épingler un message dans sa discussion, pour tout le monde                         |
| [`bp messages unpin`](#bp-messages-unpin)     | Désépingler un message                                                             |
| [`bp messages pins`](#bp-messages-pins)       | Lister les messages épinglés d’une discussion, le dernier épinglé d’abord          |
| [`bp messages search`](#bp-messages-search)   | Chercher dans les messages des discussions, les derniers d’abord                   |

## bp messages list

Lister les derniers messages d’une discussion, du plus ancien au plus récent.

En plus court : `bp messages ls`.

```sh
bp messages list [options] <discussion>
```

Avec `--since`, tous les messages depuis cette date, sauf si `--limit` est donné. Les réponses d’un fil se listent avec `--thread`. `--follow` affiche ensuite les nouveaux messages quand ils arrivent, les réponses de tous les fils aussi, à nouveau ceux modifiés ou supprimés, et les réactions quand on lit dans un terminal, jusqu’à Ctrl+C ; pour les scripts, utilisez-le avec `--jsonl`. Lister ne marque rien comme lu : voir `bp chats read`.

| Option                   | Rôle                                                                                    |
| ------------------------ | --------------------------------------------------------------------------------------- |
| `--since <date>`         | seulement les messages depuis cette date : 2h, 3j, hier, 2026-12-01, "2026-12-01 09:30" |
| `--thread, -t <message>` | plutôt le fil de ce message : son numéro ou son id                                      |
| `--follow, -f`           | continue d’afficher les messages à mesure qu’ils arrivent                               |
| `--limit, -L <nombre>`   | affiche au plus ce nombre d’éléments (par défaut : 30)                                  |
| `--all`                  | affiche tous les éléments, en récupérant toutes les pages                               |

## bp messages send

Envoyer un message dans une discussion, avec des fichiers.

En plus court : `bp messages s`.

```sh
bp messages send [options] <discussion> [texte...]
```

Le texte est en Markdown : les arguments après la discussion, les données reçues sur l’entrée standard (make test \| `bp messages send` general), `--body`, `--body-file` ou l’éditeur, qui s’ouvre sans eux en mode interactif. @ada@example.com et @"Ada Lovelace" mentionnent un membre, @channel toute la discussion, @here ceux qui sont en ligne. `--thread` répond dans le fil d’un message, `--reply-to` en cite un.

| Option                      | Rôle                                                                         |
| --------------------------- | ---------------------------------------------------------------------------- |
| `--attach, -a <fichier>`    | joint ce fichier (à répéter) ; - est l’entrée standard                       |
| `--thread, -t <message>`    | répond dans le fil de ce message : son numéro ou son id                      |
| `--reply-to, -r <message>`  | cite ce message : son numéro ou son id                                       |
| `--body, -b <Markdown>`     | le texte, en Markdown                                                        |
| `--body-file, -F <fichier>` | lit le texte, en Markdown, dans ce fichier ; - lit l’entrée standard         |
| `--editor, -e`              | écrit le texte dans l’éditeur (`$VISUAL`, `$EDITOR` ou la préférence editor) |

## bp messages edit

Modifier un de vos messages.

En plus court : `bp messages e`.

```sh
bp messages edit [options] <discussion> <message> [texte...]
```

Le nouveau texte vient des arguments, des données reçues sur l’entrée standard, de `--body`, `--body-file` ou de l’éditeur, ouvert sur le message ; sans eux, l’éditeur s’ouvre en mode interactif.

| Option                      | Rôle                                                                         |
| --------------------------- | ---------------------------------------------------------------------------- |
| `--body, -b <Markdown>`     | le texte, en Markdown                                                        |
| `--body-file, -F <fichier>` | lit le texte, en Markdown, dans ce fichier ; - lit l’entrée standard         |
| `--editor, -e`              | écrit le texte dans l’éditeur (`$VISUAL`, `$EDITOR` ou la préférence editor) |

## bp messages delete

Supprimer un message.

En plus court : `bp messages rm`.

```sh
bp messages delete [options] <discussion> <message>
```

Un des vôtres, ou celui de n’importe qui pour un admin du canal ou de l’espace.

## bp messages history

Afficher les textes précédents d’un message.

En plus court : `bp messages h`.

```sh
bp messages history [options] <discussion> <message>
```

D’un de vos messages, ou de celui de n’importe qui pour un admin du canal ou de l’espace.

## bp messages react

Réagir à un message avec un emoji : un emoji, ou le :code: d’un emoji personnalisé.

```sh
bp messages react [options] <discussion> <message> <emoji>
```

## bp messages unreact

Retirer une de vos réactions d’un message.

```sh
bp messages unreact [options] <discussion> <message> <emoji>
```

## bp messages pin

Épingler un message dans sa discussion, pour tout le monde.

```sh
bp messages pin [options] <discussion> <message>
```

## bp messages unpin

Désépingler un message.

```sh
bp messages unpin [options] <discussion> <message>
```

## bp messages pins

Lister les messages épinglés d’une discussion, le dernier épinglé d’abord.

```sh
bp messages pins [options] <discussion>
```

## bp messages search

Chercher dans les messages des discussions, les derniers d’abord.

En plus court : `bp messages find`.

```sh
bp messages search [options] <mots...>
```

Trouve les messages dont des mots commencent par chacun des mots donnés, sans tenir compte de la casse ni des accents, dans les canaux publics, et les canaux fermés et sujets dont je suis membre. Les discussions privées ne sont jamais fouillées.

| Option                    | Rôle                                                          |
| ------------------------- | ------------------------------------------------------------- |
| `--chat, -c <discussion>` | seulement dans cette discussion                               |
| `--from <membre>`         | seulement les messages de ce membre : me, un e-mail ou un nom |
| `--limit, -L <nombre>`    | affiche au plus ce nombre d’éléments (par défaut : 30)        |
| `--all`                   | affiche tous les éléments, en récupérant toutes les pages     |
