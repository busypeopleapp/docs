---
# Written by `pnpm commands` from the help of bp: don’t edit it.
title: 'bp chats'
description: 'Lister et gérer les discussions : canaux, groupes, sujets et discussions directes.'
editUrl: false
sidebar: { order: 18 }
translationOf: 'f10344fae2e2'
---

Lister et gérer les discussions : canaux, groupes, sujets et discussions directes.

En plus court : `bp ch`.

```sh
bp chats [options] [commande [options de la commande]]
```

Une discussion se désigne par le nom de son canal, groupe ou sujet (general, ch:general ou '#general'), par @ et un membre pour votre discussion directe avec cette personne, par le numéro de la tâche d’un sujet, ou par son identifiant.

| Option                 | Rôle                                                                   |
| ---------------------- | ---------------------------------------------------------------------- |
| `--unread, -u`         | seulement les discussions avec quelque chose à lire                    |
| `--kind, -k <type>`    | seulement les discussions de ce type : channel, direct, group ou topic |
| `--hidden`             | les discussions que j’ai masquées aussi                                |
| `--archived`           | les discussions archivées aussi                                        |
| `--limit, -L <nombre>` | affiche au plus ce nombre d’éléments (par défaut : 30)                 |
| `--all`                | affiche tous les éléments, en récupérant toutes les pages              |

| Commande                                                    | Rôle                                                                                      |
| ----------------------------------------------------------- | ----------------------------------------------------------------------------------------- |
| [`bp chats list`](#bp-chats-list)                           | Lister mes discussions, les dernières actives d’abord                                     |
| [`bp chats directory`](#bp-chats-directory)                 | Lister les canaux publics, même ceux où je ne suis pas                                    |
| [`bp chats show`](#bp-chats-show)                           | Afficher une discussion : ses détails, ses membres et ses messages épinglés               |
| [`bp chats create`](#bp-chats-create)                       | Créer un canal                                                                            |
| [`bp chats group`](#bp-chats-group)                         | Créer un groupe, chiffré de bout en bout                                                  |
| [`bp chats dm`](#bp-chats-dm)                               | Ouvrir une discussion directe avec un membre, chiffrée de bout en bout                    |
| [`bp chats update`](#bp-chats-update)                       | Modifier un canal, ou renommer un groupe                                                  |
| [`bp chats delete`](#bp-chats-delete)                       | Supprimer un canal ou un groupe, avec tous ses messages et fichiers                       |
| [`bp chats join`](#bp-chats-join)                           | Rejoindre un canal public                                                                 |
| [`bp chats leave`](#bp-chats-leave)                         | Quitter un canal ou un groupe                                                             |
| [`bp chats members`](#bp-chats-members)                     | Gérer les membres d’une discussion                                                        |
| [`bp chats members list`](#bp-chats-members-list)           | Lister les membres d’une discussion, ses administrateurs d’abord                          |
| [`bp chats members add`](#bp-chats-members-add)             | Ajouter des membres à un canal ou à un groupe                                             |
| [`bp chats members rm`](#bp-chats-members-rm)               | Retirer des membres d’un canal ou d’un groupe                                             |
| [`bp chats members role`](#bp-chats-members-role)           | Faire de membres d’un canal ses administrateurs, ou à nouveau de simples membres          |
| [`bp chats bans`](#bp-chats-bans)                           | Gérer les personnes bannies d’un canal                                                    |
| [`bp chats bans list`](#bp-chats-bans-list)                 | Lister les personnes bannies d’un canal, les dernières d’abord                            |
| [`bp chats bans add`](#bp-chats-bans-add)                   | Retirer des personnes d’un canal, et les empêcher de le rejoindre à nouveau               |
| [`bp chats bans rm`](#bp-chats-bans-rm)                     | Laisser des personnes bannies rejoindre à nouveau un canal                                |
| [`bp chats prefs`](#bp-chats-prefs)                         | Afficher ou changer mes notifications d’une discussion, la mettre en sourdine, la masquer |
| [`bp chats notifications`](#bp-chats-notifications)         | Afficher ou changer les e-mails sur les messages de discussion que je n’ai pas lus        |
| [`bp chats notifications get`](#bp-chats-notifications-get) | Afficher quand ces e-mails sont envoyés                                                   |
| [`bp chats notifications set`](#bp-chats-notifications-set) | Choisir quand ces e-mails sont envoyés                                                    |
| [`bp chats read`](#bp-chats-read)                           | Marquer comme lue une discussion, ou un des fils que je suis                              |

## bp chats list

Lister mes discussions, les dernières actives d’abord.

En plus court : `bp chats ls`.

```sh
bp chats list [options]
```

En mode interactif, une vue : Entrée affiche une discussion, r la marque comme lue, m la met en sourdine ou l’en sort, o l’ouvre dans le navigateur.

| Option                 | Rôle                                                                   |
| ---------------------- | ---------------------------------------------------------------------- |
| `--unread, -u`         | seulement les discussions avec quelque chose à lire                    |
| `--kind, -k <type>`    | seulement les discussions de ce type : channel, direct, group ou topic |
| `--hidden`             | les discussions que j’ai masquées aussi                                |
| `--archived`           | les discussions archivées aussi                                        |
| `--limit, -L <nombre>` | affiche au plus ce nombre d’éléments (par défaut : 30)                 |
| `--all`                | affiche tous les éléments, en récupérant toutes les pages              |

## bp chats directory

Lister les canaux publics, même ceux où je ne suis pas.

En plus court : `bp chats dir`.

```sh
bp chats directory [options]
```

Triés par nom, le canal par défaut d’abord, ou par membres, les plus grands d’abord.

| Option                 | Rôle                                                      |
| ---------------------- | --------------------------------------------------------- |
| `--name <texte>`       | seulement les canaux dont le nom contient ce texte        |
| `--sort <champ>`       | trie selon ce champ : name, members                       |
| `--limit, -L <nombre>` | affiche au plus ce nombre d’éléments (par défaut : 30)    |
| `--all`                | affiche tous les éléments, en récupérant toutes les pages |

## bp chats show

Afficher une discussion : ses détails, ses membres et ses messages épinglés.

```sh
bp chats show [options] <discussion>
```

| Option      | Rôle                                                |
| ----------- | --------------------------------------------------- |
| `--web, -W` | l’ouvre dans le navigateur plutôt que de l’afficher |

## bp chats create

Créer un canal.

En plus court : `bp chats new`.

```sh
bp chats create [options] <nom>
```

Les administrateurs de l’espace de travail créent les canaux, et en deviennent administrateurs. N’importe qui rejoint un canal public ; un canal fermé est sur invitation ; un canal privé aussi, et ses messages sont chiffrés de bout en bout, ce qui ne peut plus changer ensuite.

| Option                        | Rôle                                                                                                                  |
| ----------------------------- | --------------------------------------------------------------------------------------------------------------------- |
| `--description <description>` | sa description ; vide la retire                                                                                       |
| `--visibility, -V <qui>`      | qui le rejoint : public (tout le monde), closed (sur invitation) ou private (sur invitation, chiffré de bout en bout) |
| `--members-invite`            | ses membres invitent d’autres personnes, ou seulement ses administrateurs avec `--members-invite=false`               |
| `--member <membre>`           | un membre à ajouter, répétable                                                                                        |

## bp chats group

Créer un groupe, chiffré de bout en bout.

```sh
bp chats group [options] <membre>...
```

Cette machine démarre son chiffrement, elle doit donc être un de mes appareils : voir `bp e2ee`.

| Option         | Rôle                        |
| -------------- | --------------------------- |
| `--name <nom>` | son nom ; ses membres sinon |

## bp chats dm

Ouvrir une discussion directe avec un membre, chiffrée de bout en bout.

```sh
bp chats dm [options] <membre>
```

Celle qui existe déjà, s’il y en a une. Cette machine démarre le chiffrement d’une nouvelle, elle doit donc être un de mes appareils : voir `bp e2ee`. Écrivez-y ensuite avec `bp messages send` ada@example.com, ou `bp chat` ada@example.com.

## bp chats update

Modifier un canal, ou renommer un groupe.

En plus court : `bp chats edit`.

```sh
bp chats update [options] <discussion>
```

Seules les options données changent. Les administrateurs d’un canal le modifient ; tout membre renomme un groupe. Les discussions directes et les sujets ne se modifient pas.

| Option                        | Rôle                                                                                                    |
| ----------------------------- | ------------------------------------------------------------------------------------------------------- |
| `--name <nom>`                | le nouveau nom                                                                                          |
| `--archived`                  | l’archive, ou le rétablit avec `--archived=false`                                                       |
| `--description <description>` | sa description ; vide la retire                                                                         |
| `--visibility, -V <qui>`      | qui le rejoint : public (tout le monde) ou closed (les personnes invitées)                              |
| `--members-invite`            | ses membres invitent d’autres personnes, ou seulement ses administrateurs avec `--members-invite=false` |

## bp chats delete

Supprimer un canal ou un groupe, avec tous ses messages et fichiers.

En plus court : `bp chats rm`.

```sh
bp chats delete [options] <discussion>
```

`bp chats update` `--archived` la garde, en lecture seule.

## bp chats join

Rejoindre un canal public.

```sh
bp chats join [options] <discussion>
```

Les administrateurs de l’espace de travail rejoignent aussi les canaux fermés et les groupes, par leur identifiant, ce que le journal d’administration enregistre.

## bp chats leave

Quitter un canal ou un groupe.

```sh
bp chats leave [options] <discussion>
```

Le dernier administrateur d’un canal en nomme d’abord un autre (`bp chats members role`). Une discussion directe est plutôt masquée : `bp chats prefs` `--hide`.

## bp chats members

Gérer les membres d’une discussion.

En plus court : `bp chats m`.

## bp chats members list

Lister les membres d’une discussion, ses administrateurs d’abord.

En plus court : `bp chats members ls`.

```sh
bp chats members list [options] <discussion>
```

| Option                 | Rôle                                                      |
| ---------------------- | --------------------------------------------------------- |
| `--limit, -L <nombre>` | affiche au plus ce nombre d’éléments (par défaut : 30)    |
| `--all`                | affiche tous les éléments, en récupérant toutes les pages |

## bp chats members add

Ajouter des membres à un canal ou à un groupe.

```sh
bp chats members add [options] <discussion> <membre>...
```

## bp chats members rm

Retirer des membres d’un canal ou d’un groupe.

En plus court : `bp chats members remove`.

```sh
bp chats members rm [options] <discussion> <membre>...
```

## bp chats members role

Faire de membres d’un canal ses administrateurs, ou à nouveau de simples membres.

```sh
bp chats members role [options] <discussion> <membre>...
```

| Option              | Rôle                        |
| ------------------- | --------------------------- |
| `--role, -r <rôle>` | leur rôle : admin ou member |

## bp chats bans

Gérer les personnes bannies d’un canal.

## bp chats bans list

Lister les personnes bannies d’un canal, les dernières d’abord.

En plus court : `bp chats bans ls`.

```sh
bp chats bans list [options] <discussion>
```

| Option                 | Rôle                                                      |
| ---------------------- | --------------------------------------------------------- |
| `--limit, -L <nombre>` | affiche au plus ce nombre d’éléments (par défaut : 30)    |
| `--all`                | affiche tous les éléments, en récupérant toutes les pages |

## bp chats bans add

Retirer des personnes d’un canal, et les empêcher de le rejoindre à nouveau.

```sh
bp chats bans add [options] <discussion> <membre>...
```

## bp chats bans rm

Laisser des personnes bannies rejoindre à nouveau un canal.

En plus court : `bp chats bans remove`.

```sh
bp chats bans rm [options] <discussion> <membre>...
```

## bp chats prefs

Afficher ou changer mes notifications d’une discussion, la mettre en sourdine, la masquer.

```sh
bp chats prefs [options] <discussion>
```

Sans option, les affiche. `--mute` accepte on, off, ou le moment où elle finit : dans 2h, demain 9:00, vendredi.

| Option            | Rôle                                                           |
| ----------------- | -------------------------------------------------------------- |
| `--mute <moment>` | le met en sourdine (on), jusqu’à un moment, ou l’en sort (off) |
| `--notify <qui>`  | ce qui me notifie : all, mentions ou none                      |
| `--hide`          | la masque de mes discussions, ou l’affiche avec `--hide=false` |

## bp chats notifications

Afficher ou changer les e-mails sur les messages de discussion que je n’ai pas lus.

En plus court : `bp chats n`.

## bp chats notifications get

Afficher quand ces e-mails sont envoyés.

```sh
bp chats notifications get [options]
```

## bp chats notifications set

Choisir quand ces e-mails sont envoyés.

```sh
bp chats notifications set [options]
```

batched les envoie peu après les messages, au plus toutes les heures et pas quand je suis en ligne ; daily envoie un résumé par jour ; off n’en envoie aucun.

| Option            | Rôle                          |
| ----------------- | ----------------------------- |
| `--email <quand>` | quand : batched, daily ou off |

## bp chats read

Marquer comme lue une discussion, ou un des fils que je suis.

```sh
bp chats read [options] <discussion>
```

| Option                   | Rôle                                               |
| ------------------------ | -------------------------------------------------- |
| `--thread, -t <message>` | plutôt le fil de ce message : son numéro ou son id |
