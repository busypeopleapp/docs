---
# Written by `pnpm commands` from the help of bp: don’t edit it.
title: 'bp config'
description: 'Lire et modifier les préférences de config.toml.'
editUrl: false
sidebar: { order: 33 }
translationOf: 'bc71a5180d35'
---

Lire et modifier les préférences de config.toml.

En plus court : `bp cfg`.

| Commande                              | Rôle                                                                |
| ------------------------------------- | ------------------------------------------------------------------- |
| [`bp config list`](#bp-config-list)   | Lister les préférences et leurs valeurs                             |
| [`bp config get`](#bp-config-get)     | Afficher la valeur d’une préférence, vide pour la valeur par défaut |
| [`bp config set`](#bp-config-set)     | Définir une préférence                                              |
| [`bp config unset`](#bp-config-unset) | Remettre une préférence à sa valeur par défaut                      |
| [`bp config path`](#bp-config-path)   | Afficher le dossier de configuration                                |
| [`bp config edit`](#bp-config-edit)   | Ouvre config.toml dans l’éditeur                                    |

## bp config list

Lister les préférences et leurs valeurs.

En plus court : `bp config ls`.

```sh
bp config list [options]
```

## bp config get

Afficher la valeur d’une préférence, vide pour la valeur par défaut.

```sh
bp config get [options] <clé>
```

## bp config set

Définir une préférence.

```sh
bp config set [options] <clé> <valeur>
```

## bp config unset

Remettre une préférence à sa valeur par défaut.

```sh
bp config unset [options] <clé>
```

## bp config path

Afficher le dossier de configuration.

```sh
bp config path [options]
```

## bp config edit

Ouvre config.toml dans l’éditeur.

```sh
bp config edit [options]
```

Ouvre config.toml dans l’éditeur : la préférence editor, sinon `$VISUAL`, sinon `$EDITOR`, sinon vi (notepad sous Windows). Le fichier est créé s’il n’existe pas. bp signale ce qui ne va pas dedans une fois l’éditeur fermé.
