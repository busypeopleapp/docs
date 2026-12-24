---
# Written by `pnpm commands` from the help of bp: don’t edit it.
title: 'bp folders'
description: 'Créer et ranger les dossiers des pages.'
editUrl: false
sidebar: { order: 10 }
translationOf: 'fe7c9272e082'
---

Créer et ranger les dossiers des pages.

En plus court : `bp fd`.

Un dossier se désigne par son id, ou par son chemin depuis la racine : les noms de ses dossiers puis le sien, séparés par /, sans tenir compte de la casse (Specs/2026) ; / est la racine. `bp d ls` liste ce qu’un dossier contient. Sans sous-commande en mode interactif, les dossiers : Entrée entre dans l’un d’eux, Retour arrière remonte, et n, r, m, d et a créent, renomment, déplacent, mettent à la corbeille un dossier ou affichent son accès.

| Commande                                          | Rôle                                                    |
| ------------------------------------------------- | ------------------------------------------------------- |
| [`bp folders create`](#bp-folders-create)         | Créer un dossier                                        |
| [`bp folders rename`](#bp-folders-rename)         | Renommer un dossier                                     |
| [`bp folders move`](#bp-folders-move)             | Déplacer un dossier dans un autre, ou parmi ses voisins |
| [`bp folders trash`](#bp-folders-trash)           | Mettre des dossiers à la corbeille                      |
| [`bp folders restore`](#bp-folders-restore)       | Sortir des dossiers de la corbeille                     |
| [`bp folders path`](#bp-folders-path)             | Afficher le chemin d’un dossier                         |
| [`bp folders access`](#bp-folders-access)         | Lire et modifier qui peut ouvrir un dossier             |
| [`bp folders access get`](#bp-folders-access-get) | Afficher qui peut ouvrir un dossier, et comment         |
| [`bp folders access set`](#bp-folders-access-set) | Modifier qui peut ouvrir un dossier                     |

## bp folders create

Créer un dossier.

En plus court : `bp folders mkdir`, `bp folders new`.

```sh
bp folders create [options] <nom>
```

Crée le dossier dans `--parent`, ou à la racine. Le nom peut être un chemin, Specs/2027 : ses dossiers doivent exister, sauf si `--parents` les crée. Le nom d’un dossier est unique parmi ses voisins, quelle que soit sa casse.

| Option               | Rôle                                          |
| -------------------- | --------------------------------------------- |
| `--parent <dossier>` | le dossier où le créer (la racine par défaut) |
| `--parents, -p`      | crée les dossiers manquants du chemin         |

## bp folders rename

Renommer un dossier.

```sh
bp folders rename [options] <dossier> <nom>
```

## bp folders move

Déplacer un dossier dans un autre, ou parmi ses voisins.

En plus court : `bp folders mv`.

```sh
bp folders move [options] <dossier>
```

`--to` déplace le dossier, avec ce qu’il contient, dans un autre (/ pour la racine), à la fin de celui-ci. `--after` ou `--before` le place à côté d’un dossier voisin, dans le dossier de `--to` ou là où il est.

| Option               | Rôle                                    |
| -------------------- | --------------------------------------- |
| `--to <dossier>`     | le dossier où le déplacer               |
| `--after <dossier>`  | le dossier juste après lequel le placer |
| `--before <dossier>` | le dossier juste avant lequel le placer |

## bp folders trash

Mettre des dossiers à la corbeille.

En plus court : `bp folders rm`.

```sh
bp folders trash [options] <dossier...>
```

Un dossier part à la corbeille avec ses dossiers et les pages qu’il contient ; les pages seulement liées dedans restent où elles sont. `bp fd restore` le fait revenir. Sans arguments en mode interactif, la corbeille s’ouvre : r restaure, d supprime définitivement.

## bp folders restore

Sortir des dossiers de la corbeille.

```sh
bp folders restore [options] <dossier...>
```

Un dossier se désigne par son id ou son nom, comme `bp d trash ls` les liste. Il revient avec ce qui est parti avec lui, dans son dossier, ou à la racine quand ce dossier n’existe plus.

## bp folders path

Afficher le chemin d’un dossier.

```sh
bp folders path [options] <dossier>
```

Affiche le chemin du dossier depuis la racine (/Specs/2026), pour un dossier désigné par son id.

## bp folders access

Lire et modifier qui peut ouvrir un dossier.

Chaque entrée donne un niveau, view, comment, edit ou manage, aux membres de l’espace de travail, à un membre, à un groupe, ou aux membres d’un projet. Un dossier reçoit aussi l’accès de ses dossiers parents, sauf s’il est restreint ; ses pages reçoivent son accès à leur tour. Le dossier d’un projet reste restreint, ses membres le modifiant et ses administrateurs le gérant.

## bp folders access get

Afficher qui peut ouvrir un dossier, et comment.

```sh
bp folders access get [options] <dossier>
```

## bp folders access set

Modifier qui peut ouvrir un dossier.

```sh
bp folders access set [options] <dossier>
```

Modifie seulement les entrées données, et garde les autres : `--member` alice@example.com=edit, `--group` design=comment, `--project` mobile=view, `--workspace` view ; none retire un accès. `--restricted=false` redonne au dossier l’accès de ses dossiers parents.

| Option                          | Rôle                                                                                                |
| ------------------------------- | --------------------------------------------------------------------------------------------------- |
| `--restricted`                  | seules les entrées du dossier comptent, pas celles de ses dossiers parents                          |
| `--workspace <niveau>`          | le niveau des membres de l’espace de travail : view, comment, edit, manage, ou none pour le retirer |
| `--member <membre=niveau>`      | l’accès d’un membre : membre=niveau (à répéter)                                                     |
| `--group <groupe=niveau>`       | l’accès d’un groupe : groupe=niveau (à répéter)                                                     |
| `--project, -p <projet=niveau>` | l’accès des membres d’un projet : projet=niveau (à répéter)                                         |
