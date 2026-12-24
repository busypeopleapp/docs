---
# Written by `pnpm commands` from the help of bp: don’t edit it.
title: 'bp guests'
description: 'Lister les invités de l’espace de travail, et les révoquer.'
editUrl: false
sidebar: { order: 30 }
translationOf: 'e1d59e080034'
---

Lister les invités de l’espace de travail, et les révoquer.

Les invités sont des personnes extérieures à l’espace de travail, invitées par e-mail à une page ou à un appel. Cette commande est réservée aux administrateurs de l’espace de travail, quel que soit l’auteur de l’invitation ; `bp d guests` et bp calls guests les invitent, et gèrent ceux d’une page ou d’un appel.

| Commande                                | Rôle                                             |
| --------------------------------------- | ------------------------------------------------ |
| [`bp guests list`](#bp-guests-list)     | Lister les invités, les derniers invités d’abord |
| [`bp guests revoke`](#bp-guests-revoke) | Révoquer les invitations d’invités               |

## bp guests list

Lister les invités, les derniers invités d’abord.

En plus court : `bp guests ls`.

```sh
bp guests list [options]
```

Une ligne par invitation. En mode interactif, une vue : Entrée affiche une invitation, d la révoque.

| Option                 | Rôle                                                                                               |
| ---------------------- | -------------------------------------------------------------------------------------------------- |
| `--limit, -L <nombre>` | affiche au plus ce nombre d’éléments (par défaut : 30)                                             |
| `--all`                | affiche tous les éléments, en récupérant toutes les pages                                          |
| `--state <état>`       | seulement les invitations dans cet état : pending (pas encore entré), accepted, expired ou revoked |

## bp guests revoke

Révoquer les invitations d’invités.

En plus court : `bp guests rm`.

```sh
bp guests revoke [options] <invité>...
```

Un e-mail révoque toutes les invitations de l’invité qui fonctionnent encore, un identifiant seulement celle-là. Leurs liens cessent aussitôt de fonctionner.
