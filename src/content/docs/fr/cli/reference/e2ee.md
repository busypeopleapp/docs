---
# Written by `pnpm commands` from the help of bp: don’t edit it.
title: 'bp e2ee'
description: 'Chiffrement de bout en bout : cette machine, mes autres appareils, la sauvegarde des clés, les personnes vérifiées.'
editUrl: false
sidebar: { order: 26 }
translationOf: '5be3e1ce9053'
---

Chiffrement de bout en bout : cette machine, mes autres appareils, la sauvegarde des clés, les personnes vérifiées.

En plus court : `bp enc`.

Les discussions privées sont chiffrées d’appareil à appareil : cette machine les lit une fois qu’elle est un de mes appareils. `bp e2ee setup` en fait le premier ; quand j’en ai d’autres, `bp e2ee link` l’y ajoute, et `bp e2ee restore` s’en passe, depuis la sauvegarde des clés.

| Commande                                                      | Rôle                                                                                                                       |
| ------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| [`bp e2ee status`](#bp-e2ee-status)                           | Afficher cette machine, mon identité et mes appareils, la sauvegarde des clés et ce que permet l’espace de travail         |
| [`bp e2ee setup`](#bp-e2ee-setup)                             | Configurer le chiffrement, cette machine étant mon premier appareil                                                        |
| [`bp e2ee link`](#bp-e2ee-link)                               | Ajouter cette machine à mes appareils, avec l’approbation d’un autre                                                       |
| [`bp e2ee approve`](#bp-e2ee-approve)                         | Ajouter un autre appareil aux miens, à partir du code qu’il affiche                                                        |
| [`bp e2ee restore`](#bp-e2ee-restore)                         | Ajouter cette machine à mes appareils depuis la sauvegarde des clés, sans autre appareil                                   |
| [`bp e2ee devices`](#bp-e2ee-devices)                         | Mes appareils, qui lisent mes discussions privées                                                                          |
| [`bp e2ee devices list`](#bp-e2ee-devices-list)               | Lister mes appareils                                                                                                       |
| [`bp e2ee devices remove`](#bp-e2ee-devices-remove)           | Retirer un de mes appareils : il ne lit plus les nouveaux messages                                                         |
| [`bp e2ee backup`](#bp-e2ee-backup)                           | La sauvegarde de mes clés, pour relire mes discussions privées sans aucun de mes appareils                                 |
| [`bp e2ee backup status`](#bp-e2ee-backup-status)             | Afficher la sauvegarde des clés                                                                                            |
| [`bp e2ee backup setup`](#bp-e2ee-backup-setup)               | Créer la sauvegarde des clés : choisir un mot de passe maître, obtenir une clé de récupération                             |
| [`bp e2ee backup password`](#bp-e2ee-backup-password)         | Changer le mot de passe maître                                                                                             |
| [`bp e2ee backup recovery-key`](#bp-e2ee-backup-recovery-key) | Remplacer la clé de récupération : l’ancienne n’ouvre plus la sauvegarde                                                   |
| [`bp e2ee backup remove`](#bp-e2ee-backup-remove)             | Supprimer la sauvegarde des clés                                                                                           |
| [`bp e2ee verify`](#bp-e2ee-verify)                           | Vérifier que personne ne s’interpose entre quelqu’un et moi, en comparant notre code de sécurité                           |
| [`bp e2ee unverify`](#bp-e2ee-unverify)                       | Ne plus montrer quelqu’un comme vérifié                                                                                    |
| [`bp e2ee verifications`](#bp-e2ee-verifications)             | Lister les personnes que j’ai vérifiées, et celles dont l’identité a changé depuis                                         |
| [`bp e2ee sync`](#bp-e2ee-sync)                               | Mettre cette machine à jour : ses discussions privées, ce qu’il faut aux autres pour lui écrire, et la sauvegarde des clés |
| [`bp e2ee lock`](#bp-e2ee-lock)                               | Oublier la phrase secrète des clés de cette machine, donnée à `bp e2ee unlock`                                             |
| [`bp e2ee unlock`](#bp-e2ee-unlock)                           | Demander une seule fois la phrase secrète des clés de cette machine, jusqu’à ma déconnexion du système                     |
| [`bp e2ee reset`](#bp-e2ee-reset)                             | Repartir avec une nouvelle identité, dont cette machine est le seul appareil                                               |

## bp e2ee status

Afficher cette machine, mon identité et mes appareils, la sauvegarde des clés et ce que permet l’espace de travail.

En plus court : `bp e2ee st`.

```sh
bp e2ee status [options]
```

## bp e2ee setup

Configurer le chiffrement, cette machine étant mon premier appareil.

```sh
bp e2ee setup [options]
```

Crée mon identité de chiffrement, puis la sauvegarde de ses clés, ouverte par un mot de passe maître que je choisis, ou par la clé de récupération affichée une seule fois.

| Option         | Rôle                                                                                     |
| -------------- | ---------------------------------------------------------------------------------------- |
| `--name <nom>` | le nom de cette machine parmi mes appareils (par défaut : bp on suivi de son nom d’hôte) |
| `--stdin`      | lit le mot de passe maître sur l’entrée standard                                         |
| `--no-backup`  | ne crée pas de sauvegarde des clés                                                       |

## bp e2ee link

Ajouter cette machine à mes appareils, avec l’approbation d’un autre.

```sh
bp e2ee link [options]
```

Affiche un code à scanner ou à coller sur un appareil déjà configuré : dans les applications, Paramètres, Chiffrement, Ajouter un appareil ; dans bp, `bp e2ee approve`. Attend son approbation, 10 minutes au plus.

| Option         | Rôle                                                                                     |
| -------------- | ---------------------------------------------------------------------------------------- |
| `--name <nom>` | le nom de cette machine parmi mes appareils (par défaut : bp on suivi de son nom d’hôte) |

## bp e2ee approve

Ajouter un autre appareil aux miens, à partir du code qu’il affiche.

```sh
bp e2ee approve [options] <code>
```

Il lira mes discussions privées : n’approuvez qu’un appareil entre vos mains, qui affiche les mêmes chiffres. `--yes` ne demande rien.

## bp e2ee restore

Ajouter cette machine à mes appareils depuis la sauvegarde des clés, sans autre appareil.

```sh
bp e2ee restore [options]
```

Demande le mot de passe maître, ou la clé de récupération avec `--recovery-key`, et récupère les clés des anciens messages. Sur une machine qui est déjà un de mes appareils, récupère seulement les clés.

| Option           | Rôle                                                                                     |
| ---------------- | ---------------------------------------------------------------------------------------- |
| `--recovery-key` | ouvre la sauvegarde avec la clé de récupération                                          |
| `--stdin`        | lit le mot de passe maître, ou la clé de récupération, sur l’entrée standard             |
| `--name <nom>`   | le nom de cette machine parmi mes appareils (par défaut : bp on suivi de son nom d’hôte) |

## bp e2ee devices

Mes appareils, qui lisent mes discussions privées.

En plus court : `bp e2ee dev`.

## bp e2ee devices list

Lister mes appareils.

En plus court : `bp e2ee devices ls`.

```sh
bp e2ee devices list [options]
```

## bp e2ee devices remove

Retirer un de mes appareils : il ne lit plus les nouveaux messages.

En plus court : `bp e2ee devices rm`.

```sh
bp e2ee devices remove [options] <appareil>
```

Un appareil se désigne par son nom ou son identifiant. S’il a été volé, déconnectez-le aussi : il garde ce qu’il a déjà lu.

## bp e2ee backup

La sauvegarde de mes clés, pour relire mes discussions privées sans aucun de mes appareils.

Le serveur la garde chiffrée : seuls le mot de passe maître ou la clé de récupération l’ouvrent, et il ne les reçoit jamais.

## bp e2ee backup status

Afficher la sauvegarde des clés.

En plus court : `bp e2ee backup st`.

```sh
bp e2ee backup status [options]
```

## bp e2ee backup setup

Créer la sauvegarde des clés : choisir un mot de passe maître, obtenir une clé de récupération.

```sh
bp e2ee backup setup [options]
```

| Option    | Rôle                                             |
| --------- | ------------------------------------------------ |
| `--stdin` | lit le mot de passe maître sur l’entrée standard |

## bp e2ee backup password

Changer le mot de passe maître.

```sh
bp e2ee backup password [options]
```

| Option    | Rôle                                                     |
| --------- | -------------------------------------------------------- |
| `--stdin` | lit le nouveau mot de passe maître sur l’entrée standard |

## bp e2ee backup recovery-key

Remplacer la clé de récupération : l’ancienne n’ouvre plus la sauvegarde.

```sh
bp e2ee backup recovery-key [options]
```

Demande le mot de passe maître, qui ne change pas, lit toute la sauvegarde, puis la renvoie.

| Option    | Rôle                                             |
| --------- | ------------------------------------------------ |
| `--stdin` | lit le mot de passe maître sur l’entrée standard |

## bp e2ee backup remove

Supprimer la sauvegarde des clés.

En plus court : `bp e2ee backup rm`.

```sh
bp e2ee backup remove [options]
```

## bp e2ee verify

Vérifier que personne ne s’interpose entre quelqu’un et moi, en comparant notre code de sécurité.

```sh
bp e2ee verify [options] <membre>
```

Comparez le code avec celui que montre son application, de vive voix ou pendant un appel. Dans les scripts, le code est seulement affiché, sauf si `--code` donne celui que la personne voit : s’il est identique, elle est marquée vérifiée.

| Option          | Rôle                                                                 |
| --------------- | -------------------------------------------------------------------- |
| `--code <code>` | le code que la personne voit : la marque vérifiée s’il est identique |

## bp e2ee unverify

Ne plus montrer quelqu’un comme vérifié.

```sh
bp e2ee unverify [options] <membre>
```

## bp e2ee verifications

Lister les personnes que j’ai vérifiées, et celles dont l’identité a changé depuis.

En plus court : `bp e2ee ver`.

```sh
bp e2ee verifications [options]
```

## bp e2ee sync

Mettre cette machine à jour : ses discussions privées, ce qu’il faut aux autres pour lui écrire, et la sauvegarde des clés.

```sh
bp e2ee sync [options]
```

Cette machine rejoint les discussions privées où un autre appareil l’a fait entrer, et y fait entrer les appareils ajoutés par leurs membres. Les commandes sur une discussion privée le font pour elle, et `bp chat` pour toutes tant qu’il est ouvert.

## bp e2ee lock

Oublier la phrase secrète des clés de cette machine, donnée à `bp e2ee unlock`.

```sh
bp e2ee lock [options]
```

Seulement sur un système sans trousseau, où une phrase secrète les protège.

## bp e2ee unlock

Demander une seule fois la phrase secrète des clés de cette machine, jusqu’à ma déconnexion du système.

```sh
bp e2ee unlock [options]
```

Seulement sur un système sans trousseau, où une phrase secrète les protège.

## bp e2ee reset

Repartir avec une nouvelle identité, dont cette machine est le seul appareil.

```sh
bp e2ee reset [options]
```

Le dernier recours, sans appareil ni sauvegarde : mes autres appareils sont retirés, et les personnes qui m’ont vérifié sont averties que mon identité a changé. Demande d’abord confirmation (`--yes` dans les scripts).

| Option         | Rôle                                                                                     |
| -------------- | ---------------------------------------------------------------------------------------- |
| `--name <nom>` | le nom de cette machine parmi mes appareils (par défaut : bp on suivi de son nom d’hôte) |
