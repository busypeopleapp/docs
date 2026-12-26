---
# Written by `pnpm commands` from the help of bp: don’t edit it.
title: 'Toutes les commandes'
description: 'Toutes les commandes de bp, l’application de BusyPeople en ligne de commande, et les options qu’elles acceptent toutes.'
editUrl: false
sidebar: { order: 1 }
translationOf: 'f79b35a3b74a'
---

Toutes les commandes de `bp`, avec une page pour chacune : comment la taper, et ses options. `bp <commande> --help` dit la même chose dans votre terminal, pour la version que vous avez.

| Commande                                             | Rôle                                                                                                                                         |
| ---------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| [`bp version`](./version/)                           | Afficher la version de bp                                                                                                                    |
| [`bp auth`](./auth/), `a`                            | Se connecter aux espaces de travail et gérer leurs sessions                                                                                  |
| [`bp home`](./home/), `h`                            | Ce qui m’attend, mes tâches et mes prochains événements                                                                                      |
| [`bp notifications`](./notifications/), `n`, `inbox` | Ma boîte de réception : ce qui me concerne                                                                                                   |
| [`bp reminders`](./reminders/), `rem`                | Mes rappels, et ceux que j’ai posés pour d’autres                                                                                            |
| [`bp search`](./search/), `s`                        | Chercher dans les tâches, les pages et les messages à la fois                                                                                |
| [`bp open`](./open/), `o`                            | Ouvrir une tâche, une page, un projet, une discussion ou un événement dans le navigateur                                                     |
| [`bp docs`](./docs/), `d`                            | Lire et écrire les pages                                                                                                                     |
| [`bp folders`](./folders/), `fd`                     | Créer et ranger les dossiers des pages                                                                                                       |
| [`bp files`](./files/), `f`                          | Lister, envoyer et télécharger les fichiers de l’espace de travail                                                                           |
| [`bp project-groups`](./project-groups/), `pg`       | Gérer les groupes de projets                                                                                                                 |
| [`bp projects`](./projects/), `p`                    | Gérer les projets                                                                                                                            |
| [`bp milestones`](./milestones/), `ms`               | Gérer les jalons d’un projet                                                                                                                 |
| [`bp sprints`](./sprints/), `sp`                     | Afficher et clore les sprints d’un projet                                                                                                    |
| [`bp tasks`](./tasks/), `t`                          | Gérer les tâches des projets                                                                                                                 |
| [`bp chat`](./chat/), `c`                            | Discuter en plein écran : mes discussions, leurs messages et leurs fils, en direct                                                           |
| [`bp chats`](./chats/), `ch`                         | Lister et gérer les discussions : canaux, groupes, sujets et discussions directes                                                            |
| [`bp messages`](./messages/), `msg`                  | Lire, suivre, envoyer et chercher les messages des discussions                                                                               |
| [`bp poll`](./poll/)                                 | Créer des sondages dans les discussions, y voter et les clore                                                                                |
| [`bp calls`](./calls/)                               | Voir les appels des discussions, les terminer, y inviter des personnes                                                                       |
| [`bp presence`](./presence/)                         | Voir qui est là, et définir mon statut                                                                                                       |
| [`bp calendar`](./calendar/), `cal`                  | Mon agenda, et les calendriers                                                                                                               |
| [`bp events`](./events/), `ev`                       | Les événements des calendriers, et mes invitations                                                                                           |
| [`bp me`](./me/)                                     | Afficher mon profil, et gérer mon compte : mot de passe, seconds facteurs, sessions, apps, données                                           |
| [`bp e2ee`](./e2ee/), `enc`                          | Chiffrement de bout en bout : cette machine, mes autres appareils, la sauvegarde des clés, les personnes vérifiées                           |
| [`bp workspace`](./workspace/), `wsp`                | Gérer l’espace de travail                                                                                                                    |
| [`bp members`](./members/), `mb`                     | Lister les membres de l’espace de travail, les inviter, les modifier et les retirer                                                          |
| [`bp groups`](./groups/), `g`                        | Lister les groupes de membres, et les gérer                                                                                                  |
| [`bp guests`](./guests/)                             | Lister les invités de l’espace de travail, et les révoquer                                                                                   |
| [`bp integrations`](./integrations/), `int`          | Lister les intégrations de l’espace de travail, en ajouter et les gérer                                                                      |
| [`bp admin`](./admin/), `adm`                        | Administrer une instance : ses espaces de travail, ses utilisateurs, ses forfaits, ses stockages, ses réglages et les serveurs de ses appels |
| [`bp config`](./config/), `cfg`                      | Lire et modifier les préférences de config.toml                                                                                              |
| [`bp alias`](./alias/)                               | Gère vos raccourcis de commandes bp                                                                                                          |
| [`bp api`](./api/)                                   | Appeler n’importe quelle route de l’API                                                                                                      |
| [`bp doctor`](./doctor/)                             | Vérifier l’installation de bp : configuration, sessions, serveurs, complétion, terminal, éditeur                                             |
| [`bp skill`](./skill/), `sk`                         | Installer la skill bp pour les agents de code (Claude Code, Codex, Cursor...)                                                                |
| [`bp licences`](./licences/), `licenses`             | Les paquets dont BusyPeople est fait, et leurs licences                                                                                      |
| [`bp completion`](./completion/)                     | Afficher le script de complétion d’un shell (bash, zsh, fish, pwsh)                                                                          |

## Options de toutes les commandes

Une variable entre crochets, comme `[$BP_WORKSPACE]`, donne sa valeur à l’option quand vous ne la tapez pas.

| Option                     | Rôle                                                                                                              |
| -------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| `--workspace, -w <espace>` | espace de travail à utiliser pour cette commande, au lieu de l’actuel `[$BP_WORKSPACE]`                           |
| `--config-dir <dossier>`   | dossier de configuration et des jetons (par défaut ~/.config/busypeople) `[$BP_CONFIG_DIR]`                       |
| `--json`                   | sortie JSON ; implique `--non-interactive`                                                                        |
| `--jq <expression>`        | filtre la sortie JSON avec une expression jq ; implique `--json`                                                  |
| `--jsonl`                  | sortie JSON Lines, un objet par ligne dès son arrivée ; implique `--non-interactive`                              |
| `--non-interactive, -n`    | pas d’interface, pas de questions, texte brut `[$BP_NON_INTERACTIVE]`                                             |
| `--verbose, -v`            | requêtes et réponses avec leurs en-têtes, journaux de débogage (stderr) `[$BP_VERBOSE]`                           |
| `--quiet, -q`              | seulement l’essentiel (identifiants, sans en-têtes)                                                               |
| `--yes, -y`                | répond oui aux confirmations                                                                                      |
| `--no-color`               | pas de couleurs (`NO_COLOR` est aussi respecté)                                                                   |
| `--lang <langue>`          | langue de bp (en, fr) ; sinon `LC_ALL`, `LC_MESSAGES`, LANG                                                       |
| `--no-images`              | textes de remplacement au lieu des images `[$BP_NO_IMAGES]`                                                       |
| `--timeout <durée>`        | délai d’expiration des requêtes, en durée (45s, 2m) (par défaut : 30s) `[$BP_TIMEOUT]`                            |
| `--device-name <nom>`      | nom de cette machine dans mes sessions (par défaut : son nom d’hôte) ; none n’en envoie aucun `[$BP_DEVICE_NAME]` |
| `--version`                | affiche la version de bp                                                                                          |
