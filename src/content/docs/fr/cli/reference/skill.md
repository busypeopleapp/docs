---
# Written by `pnpm commands` from the help of bp: don’t edit it.
title: 'bp skill'
description: 'Installer la skill bp pour les agents de code (Claude Code, Codex, Cursor...).'
editUrl: false
sidebar: { order: 37 }
translationOf: 'e8c9f130d7e3'
---

Installer la skill bp pour les agents de code (Claude Code, Codex, Cursor...).

En plus court : `bp sk`.

La skill bp apprend à un agent de code à utiliser bp : lancer sans questions, vérifier la session, demander avant de changer quoi que ce soit, appeler l’API. Sa référence des commandes est écrite à partir de ce bp : mettez-la à jour avec `bp skill update` après une mise à jour de bp. Elle va dans le dossier des skills de chaque agent, pour tous les dossiers (`--global`) ou pour un seul (`--dir`, le dossier courant par défaut). bp ne met à jour et ne supprime que les copies qu’il a écrites.

| Commande                              | Rôle                                                                  |
| ------------------------------------- | --------------------------------------------------------------------- |
| [`bp skill list`](#bp-skill-list)     | Lister les agents de code et où la skill bp est installée pour chacun |
| [`bp skill add`](#bp-skill-add)       | Installer la skill bp pour les agents de code                         |
| [`bp skill remove`](#bp-skill-remove) | Supprimer la skill bp que bp a installée                              |
| [`bp skill update`](#bp-skill-update) | Réécrire la skill bp installée pour cette version de bp               |
| [`bp skill show`](#bp-skill-show)     | Afficher la skill bp, ou où elle va                                   |

## bp skill list

Lister les agents de code et où la skill bp est installée pour chacun.

En plus court : `bp skill ls`.

```sh
bp skill list [options]
```

| Option            | Rôle                                            |
| ----------------- | ----------------------------------------------- |
| `--dir <dossier>` | pour ce dossier (le dossier courant par défaut) |

## bp skill add

Installer la skill bp pour les agents de code.

En plus court : `bp skill install`.

```sh
bp skill add [options]
```

Sans `--agent`, l’installe pour les agents trouvés sur cet ordinateur (et le dossier partagé .agents) ; dans un terminal, bp demande pour quels agents et où. Un dossier de la skill que `bp n`’a pas écrit est laissé tel quel, sauf avec `--force`.

| Option            | Rôle                                                                                  |
| ----------------- | ------------------------------------------------------------------------------------- |
| `--agent <agent>` | l’agent de code (claude, codex, cursor, gemini, copilot, opencode, agents), répétable |
| `--global`        | pour tous les dossiers, dans le dossier personnel                                     |
| `--dir <dossier>` | pour ce dossier (le dossier courant par défaut)                                       |
| `--force`         | remplacer un dossier de la skill que `bp n`’a pas écrit                               |

## bp skill remove

Supprimer la skill bp que bp a installée.

En plus court : `bp skill rm`.

```sh
bp skill remove [options]
```

Sans `--agent`, la supprime pour tous les agents. Seules les copies que `bp a` écrites sont supprimées ; un dossier partagé par plusieurs agents reste jusqu’à ce que le dernier soit supprimé.

| Option            | Rôle                                                                                  |
| ----------------- | ------------------------------------------------------------------------------------- |
| `--agent <agent>` | l’agent de code (claude, codex, cursor, gemini, copilot, opencode, agents), répétable |
| `--global`        | pour tous les dossiers, dans le dossier personnel                                     |
| `--dir <dossier>` | pour ce dossier (le dossier courant par défaut)                                       |

## bp skill update

Réécrire la skill bp installée pour cette version de bp.

```sh
bp skill update [options]
```

Réécrit les copies que `bp a` écrites, pour les agents donnés (tous par défaut), globalement ou pour un dossier ; `--all` fait les deux.

| Option            | Rôle                                                                                  |
| ----------------- | ------------------------------------------------------------------------------------- |
| `--agent <agent>` | l’agent de code (claude, codex, cursor, gemini, copilot, opencode, agents), répétable |
| `--global`        | pour tous les dossiers, dans le dossier personnel                                     |
| `--dir <dossier>` | pour ce dossier (le dossier courant par défaut)                                       |
| `--all`           | les copies globales et celles du dossier                                              |

## bp skill show

Afficher la skill bp, ou où elle va.

```sh
bp skill show [options]
```

| Option            | Rôle                                                                                  |
| ----------------- | ------------------------------------------------------------------------------------- |
| `--path`          | afficher plutôt les dossiers de la skill                                              |
| `--agent <agent>` | l’agent de code (claude, codex, cursor, gemini, copilot, opencode, agents), répétable |
| `--global`        | pour tous les dossiers, dans le dossier personnel                                     |
| `--dir <dossier>` | pour ce dossier (le dossier courant par défaut)                                       |
