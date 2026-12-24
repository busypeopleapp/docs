---
# Written by `pnpm commands` from the help of bp: don’t edit it.
title: 'bp presence'
description: 'Voir qui est là, et définir mon statut.'
editUrl: false
sidebar: { order: 22 }
translationOf: '9d47266c0bd0'
---

Voir qui est là, et définir mon statut.

| Commande                              | Rôle                                                                         |
| ------------------------------------- | ---------------------------------------------------------------------------- |
| [`bp presence get`](#bp-presence-get) | Afficher qui est là : toutes les personnes connectées, ou les membres donnés |
| [`bp presence set`](#bp-presence-set) | Définir mon statut, dans tous mes espaces de travail                         |

## bp presence get

Afficher qui est là : toutes les personnes connectées, ou les membres donnés.

```sh
bp presence get [options] [membre...]
```

online (en ligne), away (absent), dnd (ne pas déranger) ou offline (hors ligne). Une personne inactive sur tous ses appareils est away aussi.

## bp presence set

Définir mon statut, dans tous mes espaces de travail.

```sh
bp presence set [options] <online|away|dnd>
```

dnd veut dire ne pas déranger. Le statut s’affiche tant que je suis connecté, jusqu’à ce que je remette online ; je suis hors ligne quand aucune de mes applications n’est connectée.
