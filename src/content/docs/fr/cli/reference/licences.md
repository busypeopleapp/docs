---
# Written by `pnpm commands` from the help of bp: don’t edit it.
title: 'bp licences'
description: 'Les paquets dont BusyPeople est fait, et leurs licences.'
editUrl: false
sidebar: { order: 38 }
translationOf: '32d35a75205c'
---

Les paquets dont BusyPeople est fait, et leurs licences.

En plus court : `bp licenses`.

```sh
bp licences [options]
```

Liste les paquets tiers inclus dans bp et dans le serveur de l’espace de travail. Un paquet inclus dans les deux n’y est qu’une fois, sauf si sa version, sa licence ou son texte diffère. Le serveur est celui de l’espace de travail courant, ou de `--workspace`, même si sa session est terminée ; quand sa liste ne peut pas être lue, les paquets de bp sont listés quand même. Sans aucune connexion, seuls ceux-ci le sont, et aucune requête n’est faite. `--json` donne aussi les textes complets. En mode interactif, sans `--cli`, `--server` ni `--name`, ouvre une vue qui cherche au fil de la frappe, où Entrée montre un paquet avec le texte de sa licence.

| Option           | Rôle                                                                |
| ---------------- | ------------------------------------------------------------------- |
| `--cli`          | seulement les paquets inclus dans bp, lus sans aucune requête       |
| `--server`       | seulement les paquets inclus dans le serveur de l’espace de travail |
| `--name <texte>` | seulement les paquets dont le nom contient ce texte                 |
