---
# Written by `pnpm commands` from the help of bp: don’t edit it.
title: 'bp home'
description: 'Ce qui m’attend, mes tâches et mes prochains événements.'
editUrl: false
sidebar: { order: 4 }
translationOf: 'be5fca5d7287'
---

Ce qui m’attend, mes tâches et mes prochains événements.

En plus court : `bp h`.

Sans sous-commande, le tableau de bord : ce qui vous attend (tel que `bp home summary` le compte), vos premières tâches ouvertes, en retard d’abord, et vos événements des 7 prochains jours.

| Commande                                    | Rôle                                                              |
| ------------------------------------------- | ----------------------------------------------------------------- |
| [`bp home summary`](#bp-home-summary)       | Compter ce qui m’attend                                           |
| [`bp home pulse`](#bp-home-pulse)           | Ma semaine en chiffres, et mes projets les plus actifs            |
| [`bp home team`](#bp-home-team)             | Avec qui je travaille : mes groupes, mes projets et leurs membres |
| [`bp home read-first`](#bp-home-read-first) | Lister les pages à lire en premier                                |

## bp home summary

Compter ce qui m’attend.

```sh
bp home summary [options]
```

## bp home pulse

Ma semaine en chiffres, et mes projets les plus actifs.

```sh
bp home pulse [options]
```

Les tâches ouvertes et celles terminées cette semaine dans vos projets, les pages en relecture, vos événements de la semaine, et vos 10 projets les plus récemment actifs avec leur sprint en cours. La semaine commence le lundi.

## bp home team

Avec qui je travaille : mes groupes, mes projets et leurs membres.

```sh
bp home team [options]
```

Vos groupes et projets avec leur nombre de membres, puis jusqu’à 20 personnes avec qui vous en partagez le plus.

## bp home read-first

Lister les pages à lire en premier.

En plus court : `bp home rf`.

```sh
bp home read-first [options]
```

Les pages à lire en premier de l’espace de travail, puis celles de vos groupes, puis celles de vos projets, chaque liste dans son ordre ; une page une seule fois, 100 au plus. En mode interactif, Entrée ouvre la page choisie, q revient à la liste.
