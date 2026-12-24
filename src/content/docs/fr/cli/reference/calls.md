---
# Written by `pnpm commands` from the help of bp: don’t edit it.
title: 'bp calls'
description: 'Voir les appels des discussions, les terminer, y inviter des personnes.'
editUrl: false
sidebar: { order: 21 }
translationOf: '1f1e9a021851'
---

Voir les appels des discussions, les terminer, y inviter des personnes.

Une discussion se nomme comme dans `bp chats` : general, ch:general, le numéro de la tâche d’un sujet, ou son id. Démarrer et rejoindre un appel se fait dans les applications.

| Commande                                                        | Rôle                                                                                         |
| --------------------------------------------------------------- | -------------------------------------------------------------------------------------------- |
| [`bp calls list`](#bp-calls-list)                               | Lister les appels d’une discussion, les plus récents d’abord                                 |
| [`bp calls current`](#bp-calls-current)                         | Afficher l’appel en cours dans une discussion, et qui y est                                  |
| [`bp calls end`](#bp-calls-end)                                 | Terminer l’appel en cours dans une discussion, pour tout le monde                            |
| [`bp calls guests`](#bp-calls-guests)                           | Gérer les invités d’un appel : des personnes extérieures à l’espace de travail               |
| [`bp calls guests list`](#bp-calls-guests-list)                 | Lister les invités d’un appel, les derniers invités d’abord                                  |
| [`bp calls guests invite`](#bp-calls-guests-invite)             | Inviter des personnes à l’appel en cours dans un canal public                                |
| [`bp calls guests revoke`](#bp-calls-guests-revoke)             | Retirer des invitations à un appel                                                           |
| [`bp calls backgrounds`](#bp-calls-backgrounds)                 | Gérer les images affichées derrière moi dans les appels vidéo                                |
| [`bp calls backgrounds list`](#bp-calls-backgrounds-list)       | Lister mes arrière-plans et ceux partagés avec l’espace de travail, les plus récents d’abord |
| [`bp calls backgrounds add`](#bp-calls-backgrounds-add)         | Ajouter des images à mes arrière-plans                                                       |
| [`bp calls backgrounds delete`](#bp-calls-backgrounds-delete)   | Supprimer des arrière-plans, avec leurs images                                               |
| [`bp calls backgrounds share`](#bp-calls-backgrounds-share)     | Partager de mes arrière-plans avec l’espace de travail                                       |
| [`bp calls backgrounds unshare`](#bp-calls-backgrounds-unshare) | Réserver à nouveau des arrière-plans partagés à qui les a ajoutés                            |

## bp calls list

Lister les appels d’une discussion, les plus récents d’abord.

En plus court : `bp calls ls`.

```sh
bp calls list [options] <discussion>
```

| Option                 | Rôle                                                      |
| ---------------------- | --------------------------------------------------------- |
| `--limit, -L <nombre>` | affiche au plus ce nombre d’éléments (par défaut : 30)    |
| `--all`                | affiche tous les éléments, en récupérant toutes les pages |

## bp calls current

Afficher l’appel en cours dans une discussion, et qui y est.

```sh
bp calls current [options] <discussion>
```

Code de sortie 4 quand il n’y en a pas.

## bp calls end

Terminer l’appel en cours dans une discussion, pour tout le monde.

```sh
bp calls end [options] <discussion>
```

Pour qui l’a démarré, et les admins de la discussion et de l’espace de travail. Demande d’abord (`--yes` dans les scripts).

## bp calls guests

Gérer les invités d’un appel : des personnes extérieures à l’espace de travail.

Pour qui a démarré l’appel, dans un canal public. Un invité reçoit un lien par email, qui marche jusqu’à la fin de l’appel.

## bp calls guests list

Lister les invités d’un appel, les derniers invités d’abord.

En plus court : `bp calls guests ls`.

```sh
bp calls guests list [options] <discussion>
```

| Option           | Rôle                                                                   |
| ---------------- | ---------------------------------------------------------------------- |
| `--call <appel>` | cet appel, par l’id que donne `bp calls ls`, au lieu de celui en cours |

## bp calls guests invite

Inviter des personnes à l’appel en cours dans un canal public.

```sh
bp calls guests invite [options] <discussion> <email>...
```

5 invités au plus par appel. Une personne invitée à nouveau reçoit un nouveau lien, et l’ancien ne marche plus.

## bp calls guests revoke

Retirer des invitations à un appel.

En plus court : `bp calls guests rm`.

```sh
bp calls guests revoke [options] <discussion> <email>...
```

Leur lien ne marche plus, et ils quittent l’appel aussitôt.

| Option           | Rôle                                                                   |
| ---------------- | ---------------------------------------------------------------------- |
| `--call <appel>` | cet appel, par l’id que donne `bp calls ls`, au lieu de celui en cours |

## bp calls backgrounds

Gérer les images affichées derrière moi dans les appels vidéo.

En plus court : `bp calls bg`.

Un arrière-plan est désigné par le nom de son fichier, ou par son id.

## bp calls backgrounds list

Lister mes arrière-plans et ceux partagés avec l’espace de travail, les plus récents d’abord.

En plus court : `bp calls backgrounds ls`.

```sh
bp calls backgrounds list [options]
```

## bp calls backgrounds add

Ajouter des images à mes arrière-plans.

```sh
bp calls backgrounds add [options] <chemin>...
```

JPEG, PNG ou WebP, jusqu’à 10 Mo ; 5 arrière-plans au plus, dont 3 partagés.

| Option     | Rôle                                 |
| ---------- | ------------------------------------ |
| `--shared` | les partage avec l’espace de travail |

## bp calls backgrounds delete

Supprimer des arrière-plans, avec leurs images.

En plus court : `bp calls backgrounds rm`.

```sh
bp calls backgrounds delete [options] <arrière-plan>...
```

Les vôtres, ou un partagé pour un admin de l’espace de travail. Demande d’abord (`--yes` dans les scripts).

## bp calls backgrounds share

Partager de mes arrière-plans avec l’espace de travail.

```sh
bp calls backgrounds share [options] <arrière-plan>...
```

## bp calls backgrounds unshare

Réserver à nouveau des arrière-plans partagés à qui les a ajoutés.

```sh
bp calls backgrounds unshare [options] <arrière-plan>...
```
