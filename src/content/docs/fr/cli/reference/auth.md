---
# Written by `pnpm commands` from the help of bp: don’t edit it.
title: 'bp auth'
description: 'Se connecter aux espaces de travail et gérer leurs sessions.'
editUrl: false
sidebar: { order: 3 }
translationOf: '064e4255f08b'
---

Se connecter aux espaces de travail et gérer leurs sessions.

En plus court : `bp a`.

Se connecte par le navigateur, avec n’importe quelle méthode de connexion de l’espace de travail et son second facteur. Les sessions durent 31 jours sans utilisation. Les jetons sont gardés dans le trousseau du système, ou dans le dossier tokens du dossier de config quand il n’y en a pas.

| Commande                                  | Rôle                                                                             |
| ----------------------------------------- | -------------------------------------------------------------------------------- |
| [`bp auth workspace`](#bp-auth-workspace) | Se connecter à un espace de travail et en faire l’actuel                         |
| [`bp auth instance`](#bp-auth-instance)   | Se connecter à l’administration d’une instance                                   |
| [`bp auth list`](#bp-auth-list)           | Lister les espaces de travail connectés, l’actuel marqué                         |
| [`bp auth use`](#bp-auth-use)             | Changer l’espace de travail actuel                                               |
| [`bp auth status`](#bp-auth-status)       | Afficher l’utilisateur, l’espace de travail, la session et la version du serveur |
| [`bp auth refresh`](#bp-auth-refresh)     | Rafraîchir la session maintenant                                                 |
| [`bp auth logout`](#bp-auth-logout)       | Se déconnecter : terminer la session sur le serveur et l’oublier                 |
| [`bp auth token`](#bp-auth-token)         | Afficher le jeton de la session, pour les scripts                                |

## bp auth workspace

Se connecter à un espace de travail et en faire l’actuel.

En plus court : `bp auth ws`.

```sh
bp auth workspace [options] <adresse>
```

Ouvre la page de connexion de l’espace de travail dans le navigateur ; bp reçoit la session une fois connecté. L’adresse est celle de l’espace de travail, comme team.example.com. Avec `--no-browser`, ouvrez le lien sur n’importe quel appareil et tapez le code affiché par la page.

| Option          | Rôle                                                                                               |
| --------------- | -------------------------------------------------------------------------------------------------- |
| `--no-browser`  | n’ouvre pas le navigateur : ouvrez le lien sur n’importe quel appareil, puis tapez le code affiché |
| `--alias <nom>` | nom court à donner à l’espace de travail, pour `--workspace`                                       |

## bp auth instance

Se connecter à l’administration d’une instance.

En plus court : `bp auth in`.

```sh
bp auth instance [options] <adresse>
```

Se connecte à l’hôte d’administration de l’instance (admin.example.com), en tant qu’administrateur de l’instance ; `bp admin` et bp api admin utilisent cette session. N’importe quelle adresse de l’instance convient : son hôte d’administration, son domaine ou un espace de travail.

| Option         | Rôle                                                                                               |
| -------------- | -------------------------------------------------------------------------------------------------- |
| `--no-browser` | n’ouvre pas le navigateur : ouvrez le lien sur n’importe quel appareil, puis tapez le code affiché |

## bp auth list

Lister les espaces de travail connectés, l’actuel marqué.

En plus court : `bp auth ls`.

```sh
bp auth list [options]
```

## bp auth use

Changer l’espace de travail actuel.

En plus court : `bp auth u`.

```sh
bp auth use [options] <espace>
```

## bp auth status

Afficher l’utilisateur, l’espace de travail, la session et la version du serveur.

En plus court : `bp auth st`.

```sh
bp auth status [options] [espace]
```

## bp auth refresh

Rafraîchir la session maintenant.

```sh
bp auth refresh [options] [espace]
```

## bp auth logout

Se déconnecter : terminer la session sur le serveur et l’oublier.

En plus court : `bp auth out`.

```sh
bp auth logout [options] [espace]
```

| Option  | Rôle                                                      |
| ------- | --------------------------------------------------------- |
| `--all` | se déconnecte de tous les espaces de travail et instances |

## bp auth token

Afficher le jeton de la session, pour les scripts.

```sh
bp auth token [options] [espace]
```

Affiche le jeton de la session seul, pour les outils qui appellent l’API eux-mêmes (Authorization: Bearer). Quiconque l’a agit en votre nom : ne le partagez jamais.
