---
title: Administrer une instance avec bp
description: Pour les administrateurs d’une instance. Espaces de travail, comptes, forfaits, stockages et réglages de tout le serveur, depuis le terminal.
sidebar: { order: 13 }
translationOf: 'e260d6b0cac2'
---

Une **instance** est un serveur BusyPeople, avec tous ses espaces de travail. Cette page est pour ses administrateurs. Ce que chaque chose veut dire est dans [S’occuper d’une instance](../../instance/look-after-an-instance/) ; voici les commandes.

## Se connecter à l’administration

C’est une session à part, en plus de celles de vos espaces de travail :

```sh
bp auth instance admin.example.com
```

`bp admin` agit ensuite sur l’instance de l’espace de travail courant. Vous vous occupez de plusieurs instances ? Dites laquelle : `bp -w admin.example.com admin workspaces list`.

## Les espaces de travail

```sh
bp admin workspaces list
bp admin workspaces create "Club de lecture" --owner zoe@example.com
bp admin workspaces show club-de-lecture
```

```text
espace de travail Club de lecture créé, avec zoe@example.com comme admin : https://club-de-lecture.example.com
```

`--owner` prend une personne qui a déjà un compte. Au début, personne d’autre n’est dans l’espace, pas même vous.

| Vous voulez                             | Tapez                                                                   |
| --------------------------------------- | ----------------------------------------------------------------------- |
| Changer son nom, son adresse            | `bp admin workspaces update club-de-lecture --name "Cercle de lecture"` |
| Bloquer les changements, pas la lecture | `bp admin workspaces update club-de-lecture --state read-only`          |
| Le supprimer                            | `bp admin workspaces delete club-de-lecture`                            |
| Le faire revenir                        | `bp admin workspaces restore club-de-lecture`                           |
| Voir ceux qui sont supprimés            | `bp admin workspaces list --deleted`                                    |
| Gérer qui en fait partie                | `bp admin workspaces members list club-de-lecture`                      |
| Nommer un administrateur                | `bp admin workspaces admins grant club-de-lecture karim@example.com`    |
| Renvoyer une invitation                 | `bp admin workspaces members resend acme ada@example.com`               |

Un espace supprimé est gardé 30 jours, sauf si l’instance est réglée autrement. Ensuite, tout ce qu’il contient disparaît.

## Les comptes

```sh
bp admin users create "Ada Lovelace <ada@example.com>" --workspace acme
bp admin users list ada
bp admin users show ada@example.com
```

Un nouveau compte doit rejoindre au moins un espace de travail, et la personne reçoit une invitation. Quand le serveur n’envoie pas d’e-mails, `bp` vous donne le lien.

| Vous voulez                              | Tapez                                                    |
| ---------------------------------------- | -------------------------------------------------------- |
| Bloquer un compte                        | `bp admin users update ada@example.com --disabled`       |
| Le débloquer                             | `bp admin users update ada@example.com --disabled=false` |
| Le déconnecter partout                   | `bp admin users sign-out ada@example.com`                |
| Changer le nom de la personne            | `bp admin users names ada@example.com --last-name King`  |
| Retirer un second facteur perdu          | `bp admin users reset-mfa ada@example.com`               |
| En faire un administrateur de l’instance | `bp admin users update ada@example.com --instance-admin` |

> [!WARNING]
> Avant `reset-mfa`, vérifiez que la demande vient bien de cette personne, en l’appelant par exemple.

## Les réglages

```sh
bp admin settings list --changed
bp admin settings list mail
bp admin settings get workspaces.workspaces.purge_days
bp admin settings set workspaces.workspaces.purge_days 60
```

Les secrets sont masqués, et `bp` n’en prend jamais sur la ligne de commande : il les demande, ou les lit avec `--stdin`. Les réglages sont expliqués dans [Changer les réglages de l’instance](../../instance/settings/).

## Limites, stockages et connexion

```sh
bp admin plans create Petit --users 20 --storage 10GB --feature all
bp admin workspaces update club-de-lecture --plan Petit
```

Un **forfait** dit ce qu’un espace peut utiliser. Une fonctionnalité que vous ne nommez pas est désactivée : `--feature all` les garde donc toutes. Sans forfait, un espace n’a aucune limite. Voyez [Limiter ce qu’un espace peut utiliser](../../instance/limits/).

```sh
bp admin storages list
bp admin storages validate files      # écrit et supprime un fichier d’essai
bp admin providers list               # Google, Apple, Microsoft, LinkedIn, GitHub
bp admin providers set google --client-id 1234.apps.example.com
bp admin providers on google
```

Voyez [Choisir où sont gardés les fichiers](../../instance/storages/) et [Ajouter des boutons de connexion](../../instance/sign-in-providers/).

## Les données d’un membre

À sa demande écrite, vous pouvez exporter ou effacer ce qu’un membre a dans un espace de travail. Les deux sont notés dans le journal d’administration :

```sh
bp admin workspaces export-member acme ada@example.com
bp admin workspaces erase-member acme ada@example.com
```

La première vous donne une archive à lui remettre. La seconde est définitive, et demande deux fois.

## Essayez vous-même

Ceci ne change rien :

1. `bp admin workspaces list` : tous les espaces de travail, avec leur forfait et leur état.
2. `bp admin users list` : les comptes dont la personne, encore **invitée**, n’est jamais venue.
3. `bp admin settings list --changed` : ce qui rend votre instance différente.

## Aller plus loin

- **Plein écran :** les listes de `bp admin` ouvrent une vue avec des touches pour créer, modifier et supprimer.
- **Ce qui n’a pas de commande** passe par l’API : `bp api admin GET /settings`, par exemple. Voyez [Appeler l’API](../scripts/#appeler-lapi).

## Et ensuite ?

- [Utiliser bp dans des scripts](../scripts/)
- Référence : [`bp admin`](../reference/admin/)
