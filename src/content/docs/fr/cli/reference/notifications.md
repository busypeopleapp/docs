---
# Written by `pnpm commands` from the help of bp: don’t edit it.
title: 'bp notifications'
description: 'Ma boîte de réception : ce qui me concerne.'
editUrl: false
sidebar: { order: 5 }
translationOf: '26c48f7cbf8f'
---

Ma boîte de réception : ce qui me concerne.

En plus court : `bp n`, `bp inbox`.

| Commande                                                    | Rôle                                                       |
| ----------------------------------------------------------- | ---------------------------------------------------------- |
| [`bp notifications list`](#bp-notifications-list)           | Lister mes notifications, les plus récentes d’abord        |
| [`bp notifications watch`](#bp-notifications-watch)         | Afficher mes nouvelles notifications dès qu’elles arrivent |
| [`bp notifications count`](#bp-notifications-count)         | Compter mes notifications non lues                         |
| [`bp notifications read`](#bp-notifications-read)           | Marquer des notifications comme lues                       |
| [`bp notifications email`](#bp-notifications-email)         | Le résumé par e-mail de mes notifications non lues         |
| [`bp notifications email get`](#bp-notifications-email-get) | Afficher l’envoi par e-mail de mes notifications non lues  |
| [`bp notifications email set`](#bp-notifications-email-set) | Changer l’envoi par e-mail de mes notifications non lues   |

## bp notifications list

Lister mes notifications, les plus récentes d’abord.

En plus court : `bp notifications ls`.

```sh
bp notifications list [options]
```

En mode interactif, Entrée ouvre ce dont parle une notification (une page, une tâche) et la marque comme lue, q revient à la liste, et c copie la commande bp qui l’affiche.

| Option                 | Rôle                                                      |
| ---------------------- | --------------------------------------------------------- |
| `--unread, -u`         | seulement les non lues                                    |
| `--limit, -L <nombre>` | affiche au plus ce nombre d’éléments (par défaut : 30)    |
| `--all`                | affiche tous les éléments, en récupérant toutes les pages |

## bp notifications watch

Afficher mes nouvelles notifications dès qu’elles arrivent.

En plus court : `bp notifications w`.

```sh
bp notifications watch [options]
```

Jusqu’à Ctrl+C, les plus anciennes d’abord ; celles déjà là se lisent avec `bp n ls`. Rien n’est marqué comme lu. Pour les scripts, à utiliser avec `--jsonl`.

## bp notifications count

Compter mes notifications non lues.

```sh
bp notifications count [options]
```

## bp notifications read

Marquer des notifications comme lues.

```sh
bp notifications read [options] [id de notification...]
```

Marque comme lues les notifications données, par leur id tel que `bp n ls` `--json` l’affiche, ou toutes avec `--all`.

| Option  | Rôle                                       |
| ------- | ------------------------------------------ |
| `--all` | marque toutes les notifications comme lues |

## bp notifications email

Le résumé par e-mail de mes notifications non lues.

daily envoie un e-mail par jour à l’heure de votre choix (08:00 par défaut) ; batched envoie jusqu’à un nombre d’e-mails par jour (4 par défaut), aucun quand vous êtes en ligne ; off n’en envoie aucun.

## bp notifications email get

Afficher l’envoi par e-mail de mes notifications non lues.

En plus court : `bp notifications email show`.

```sh
bp notifications email get [options]
```

## bp notifications email set

Changer l’envoi par e-mail de mes notifications non lues.

```sh
bp notifications email set [options]
```

| Option             | Rôle                                                            |
| ------------------ | --------------------------------------------------------------- |
| `--digest <mode>`  | le mode du résumé : daily, batched ou off                       |
| `--at <HH:MM>`     | l’heure de l’e-mail quotidien, en HH:MM dans mon fuseau horaire |
| `--per-day <jour>` | le nombre maximum d’e-mails groupés par jour, de 1 à 24         |
