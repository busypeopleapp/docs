---
# Written by `pnpm commands` from the help of bp: don’t edit it.
title: 'bp alias'
description: 'Gère vos raccourcis de commandes bp.'
editUrl: false
sidebar: { order: 34 }
translationOf: '906ba0953966'
---

Gère vos raccourcis de commandes bp.

Un alias remplace le début d’une commande : avec `bp alias set` mine "tasks ls `--assignee` me", bp mine lance bp tasks ls `--assignee` me, suivi des mots tapés après mine. Un alias ne peut pas porter le nom d’une commande, et son expansion n’est pas développée à nouveau.

| Commande                          | Rôle                       |
| --------------------------------- | -------------------------- |
| [`bp alias set`](#bp-alias-set)   | Créer ou modifier un alias |
| [`bp alias list`](#bp-alias-list) | Lister les alias           |
| [`bp alias rm`](#bp-alias-rm)     | Supprimer un alias         |

## bp alias set

Créer ou modifier un alias.

```sh
bp alias set [options] <nom> <expansion>
```

## bp alias list

Lister les alias.

En plus court : `bp alias ls`.

```sh
bp alias list [options]
```

## bp alias rm

Supprimer un alias.

En plus court : `bp alias remove`.

```sh
bp alias rm [options] <nom>
```
