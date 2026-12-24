---
# Written by `pnpm commands` from the help of bp: don’t edit it.
title: 'bp workspace'
description: 'Gérer l’espace de travail.'
editUrl: false
sidebar: { order: 27 }
translationOf: '93d8a8a82cbe'
---

Gérer l’espace de travail.

En plus court : `bp wsp`.

| Commande                                                          | Rôle                                                                                                    |
| ----------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| [`bp workspace show`](#bp-workspace-show)                         | Afficher l’espace de travail et, pour ses admins, ce que permet son forfait                             |
| [`bp workspace update`](#bp-workspace-update)                     | Modifier le nom et la description de l’espace de travail                                                |
| [`bp workspace settings`](#bp-workspace-settings)                 | Lire et modifier les réglages de l’espace de travail                                                    |
| [`bp workspace settings list`](#bp-workspace-settings-list)       | Lister les réglages, avec leurs valeurs                                                                 |
| [`bp workspace settings get`](#bp-workspace-settings-get)         | Afficher un réglage : sa valeur, ce qu’il fait et ce qu’il prend                                        |
| [`bp workspace settings set`](#bp-workspace-settings-set)         | Modifier un réglage, ou lui rendre sa valeur par défaut                                                 |
| [`bp workspace work-hours`](#bp-workspace-work-hours)             | Lire et régler les jours et horaires de travail                                                         |
| [`bp workspace work-hours get`](#bp-workspace-work-hours-get)     | Afficher les horaires de travail, et ce qui est refusé en dehors                                        |
| [`bp workspace work-hours set`](#bp-workspace-work-hours-set)     | Modifier les horaires de travail, le fuseau horaire et qui est exempté                                  |
| [`bp workspace activity`](#bp-workspace-activity)                 | Afficher ce qui a changé dans l’espace de travail, le plus récent d’abord                               |
| [`bp workspace domains`](#bp-workspace-domains)                   | Prouver les domaines e-mail de l’espace de travail                                                      |
| [`bp workspace domains list`](#bp-workspace-domains-list)         | Lister les domaines, et l’enregistrement DNS qui prouve chacun                                          |
| [`bp workspace domains add`](#bp-workspace-domains-add)           | Ajouter un domaine, et afficher l’enregistrement DNS qui le prouve                                      |
| [`bp workspace domains verify`](#bp-workspace-domains-verify)     | Chercher l’enregistrement DNS d’un domaine, ce qui le vérifie                                           |
| [`bp workspace domains delete`](#bp-workspace-domains-delete)     | Retirer un domaine                                                                                      |
| [`bp workspace idp`](#bp-workspace-idp)                           | Gérer les fournisseurs d’identité propres à l’espace de travail (OpenID Connect, SAML, LDAP)            |
| [`bp workspace idp list`](#bp-workspace-idp-list)                 | Lister les fournisseurs d’identité                                                                      |
| [`bp workspace idp show`](#bp-workspace-idp-show)                 | Afficher un fournisseur d’identité : sa configuration, et les URL à y enregistrer                       |
| [`bp workspace idp add`](#bp-workspace-idp-add)                   | Ajouter un fournisseur d’identité                                                                       |
| [`bp workspace idp update`](#bp-workspace-idp-update)             | Modifier un fournisseur d’identité, l’activer ou le désactiver                                          |
| [`bp workspace idp test`](#bp-workspace-idp-test)                 | Vérifier que le serveur joint un annuaire LDAP, et y trouve un utilisateur                              |
| [`bp workspace idp delete`](#bp-workspace-idp-delete)             | Retirer un fournisseur d’identité                                                                       |
| [`bp workspace emoji`](#bp-workspace-emoji)                       | Gérer les emojis personnalisés, écrits :code:                                                           |
| [`bp workspace emoji list`](#bp-workspace-emoji-list)             | Lister les emojis personnalisés, avec leurs images                                                      |
| [`bp workspace emoji add`](#bp-workspace-emoji-add)               | Ajouter un emoji personnalisé                                                                           |
| [`bp workspace emoji delete`](#bp-workspace-emoji-delete)         | Supprimer un emoji personnalisé                                                                         |
| [`bp workspace encryption`](#bp-workspace-encryption)             | Ce que l’espace de travail permet pour ses discussions privées, chiffrées de bout en bout               |
| [`bp workspace encryption get`](#bp-workspace-encryption-get)     | Afficher si les discussions privées sont permises, et comment leurs clés se récupèrent                  |
| [`bp workspace encryption set`](#bp-workspace-encryption-set)     | Changer ce que l’espace de travail permet pour ses discussions privées                                  |
| [`bp workspace read-first`](#bp-workspace-read-first)             | Les pages que les nouveaux venus lisent en premier : de l’espace de travail, d’un groupe ou d’un projet |
| [`bp workspace read-first list`](#bp-workspace-read-first-list)   | Lister les pages à lire en premier, dans leur ordre                                                     |
| [`bp workspace read-first pin`](#bp-workspace-read-first-pin)     | Ajouter des pages à lire en premier, en fin de liste                                                    |
| [`bp workspace read-first unpin`](#bp-workspace-read-first-unpin) | Retirer des pages des pages à lire en premier                                                           |
| [`bp workspace read-first order`](#bp-workspace-read-first-order) | Ordonner les pages à lire en premier                                                                    |

## bp workspace show

Afficher l’espace de travail et, pour ses admins, ce que permet son forfait.

```sh
bp workspace show [options]
```

Un forfait est choisi par les admins de l’instance ; sans forfait, rien n’est limité.

## bp workspace update

Modifier le nom et la description de l’espace de travail.

```sh
bp workspace update [options]
```

Pour les admins de l’espace de travail. `--description` "" l’efface. L’adresse est changée par les admins de l’instance.

| Option                        | Rôle                    |
| ----------------------------- | ----------------------- |
| `--name <nom>`                | le nouveau nom          |
| `--description <description>` | la nouvelle description |

## bp workspace settings

Lire et modifier les réglages de l’espace de travail.

## bp workspace settings list

Lister les réglages, avec leurs valeurs.

En plus court : `bp workspace settings ls`.

```sh
bp workspace settings list [options]
```

En mode interactif, Entrée modifie le réglage sélectionné, et d lui rend sa valeur par défaut.

| Option                   | Rôle                                                      |
| ------------------------ | --------------------------------------------------------- |
| `--category <catégorie>` | seulement ceux de cette catégorie, le début de leurs clés |
| `--changed`              | seulement ceux que l’espace de travail a modifiés         |

## bp workspace settings get

Afficher un réglage : sa valeur, ce qu’il fait et ce qu’il prend.

```sh
bp workspace settings get [options] <réglage>
```

Dans un script, écrit la valeur seule.

## bp workspace settings set

Modifier un réglage, ou lui rendre sa valeur par défaut.

```sh
bp workspace settings set [options] <réglage> [valeur]
```

Pour les admins de l’espace de travail. on et off sont les valeurs d’un interrupteur ; `bp wsp settings get` montre ce que prend un autre réglage.

| Option      | Rôle                          |
| ----------- | ----------------------------- |
| `--default` | lui rend sa valeur par défaut |

## bp workspace work-hours

Lire et régler les jours et horaires de travail.

En plus court : `bp workspace hours`.

## bp workspace work-hours get

Afficher les horaires de travail, et ce qui est refusé en dehors.

```sh
bp workspace work-hours get [options]
```

## bp workspace work-hours set

Modifier les horaires de travail, le fuseau horaire et qui est exempté.

```sh
bp workspace work-hours set [options]
```

Pour les admins de l’espace de travail. Seul ce qui est donné change : `--day` mon-fri=09:00-12:00,14:00-18:00 `--day` sat=off. Ce qui est refusé hors de ces heures est dans les réglages workhours.restrict\_\*.

| Option                      | Rôle                                                                                      |
| --------------------------- | ----------------------------------------------------------------------------------------- |
| `--day <jour>`              | les heures d’un jour, ou de plusieurs : mon=09:00-18:00, mon-fri=..., sat=off ; répétable |
| `--timezone, --tz <fuseau>` | le fuseau horaire de l’espace de travail, comme Europe/Paris                              |
| `--add-exempt <membre>`     | un membre à qui rien n’est refusé ; répétable                                             |
| `--rm-exempt <membre>`      | un membre qui n’est plus exempté ; répétable                                              |

## bp workspace activity

Afficher ce qui a changé dans l’espace de travail, le plus récent d’abord.

En plus court : `bp workspace act`.

```sh
bp workspace activity [options]
```

Dans les projets dont je suis membre et les pages que je peux ouvrir : tâches, sprints, jalons, pages, et les membres arrivés.

| Option                 | Rôle                                                                        |
| ---------------------- | --------------------------------------------------------------------------- |
| `--limit, -L <nombre>` | affiche au plus ce nombre d’éléments (par défaut : 30)                      |
| `--all`                | affiche tous les éléments, en récupérant toutes les pages                   |
| `--since <moment>`     | seulement ce qui s’est passé depuis ce moment : 7j, hier, 2026-12-01...     |
| `--kind <type>`        | seulement ce type d’événement, ou son premier mot : task, page.published... |

## bp workspace domains

Prouver les domaines e-mail de l’espace de travail.

Les fournisseurs d’identité propres à l’espace de travail (`bp wsp idp`) ne connectent que les e-mails de ses domaines vérifiés.

## bp workspace domains list

Lister les domaines, et l’enregistrement DNS qui prouve chacun.

En plus court : `bp workspace domains ls`.

```sh
bp workspace domains list [options]
```

## bp workspace domains add

Ajouter un domaine, et afficher l’enregistrement DNS qui le prouve.

```sh
bp workspace domains add [options] <domaine>
```

Ajoutez l’enregistrement TXT au DNS du domaine, puis lancez `bp wsp domains verify`.

## bp workspace domains verify

Chercher l’enregistrement DNS d’un domaine, ce qui le vérifie.

```sh
bp workspace domains verify [options] <domaine>
```

Un nouvel enregistrement peut mettre un moment à être vu. Il est revérifié chaque jour : gardez-le.

## bp workspace domains delete

Retirer un domaine.

En plus court : `bp workspace domains rm`.

```sh
bp workspace domains delete [options] <domaine>
```

## bp workspace idp

Gérer les fournisseurs d’identité propres à l’espace de travail (OpenID Connect, SAML, LDAP).

Pour les admins de l’espace de travail. Ils connectent les e-mails de ses domaines vérifiés : voir `bp wsp domains`. La configuration est du JSON avec commentaires, écrit dans mon éditeur ou donné avec `--file` (- pour stdin) : jamais en options, puisqu’elle contient des secrets.

## bp workspace idp list

Lister les fournisseurs d’identité.

En plus court : `bp workspace idp ls`.

```sh
bp workspace idp list [options]
```

## bp workspace idp show

Afficher un fournisseur d’identité : sa configuration, et les URL à y enregistrer.

```sh
bp workspace idp show [options] <idp>
```

## bp workspace idp add

Ajouter un fournisseur d’identité.

```sh
bp workspace idp add [options]
```

Ouvre mon éditeur sur la configuration à remplir ; `--file` la donne déjà écrite, comme {"kind": "oidc", "name": "Example", "oidc": {"issuer": ..., "client_id": ..., "client_secret": ...}}. Une option remplace ce qu’elle dit. Enregistrez chez le fournisseur les URL affichées ensuite, puis activez-le : `bp wsp idp update` \<idp> `--enabled` on.

| Option                  | Rôle                                                                       |
| ----------------------- | -------------------------------------------------------------------------- |
| `--kind <type>`         | le type de fournisseur : oidc, saml ou ldap                                |
| `--name <nom>`          | le nom sur le bouton de connexion                                          |
| `--enabled <on ou off>` | permet aux membres de se connecter avec : on ou off                        |
| `--file, -F <chemin>`   | lit la configuration à ce chemin, du JSON avec commentaires ; - pour stdin |

## bp workspace idp update

Modifier un fournisseur d’identité, l’activer ou le désactiver.

```sh
bp workspace idp update [options] <idp>
```

Avec `--name` et `--enabled` seuls, ne change qu’eux. Sinon, ouvre mon éditeur sur sa configuration, ou lit `--file`, avec seulement ce qui change. Les secrets ne sont pas affichés : ceux qui n’y sont pas restent.

| Option                  | Rôle                                                                       |
| ----------------------- | -------------------------------------------------------------------------- |
| `--name <nom>`          | le nom sur le bouton de connexion                                          |
| `--enabled <on ou off>` | permet aux membres de se connecter avec : on ou off                        |
| `--file, -F <chemin>`   | lit la configuration à ce chemin, du JSON avec commentaires ; - pour stdin |

## bp workspace idp test

Vérifier que le serveur joint un annuaire LDAP, et y trouve un utilisateur.

```sh
bp workspace idp test [options] <idp>
```

Ne change rien, que le fournisseur soit activé ou non. Seulement pour LDAP.

| Option             | Rôle                                      |
| ------------------ | ----------------------------------------- |
| `--email <e-mail>` | cherche aussi l’utilisateur de cet e-mail |

## bp workspace idp delete

Retirer un fournisseur d’identité.

En plus court : `bp workspace idp rm`.

```sh
bp workspace idp delete [options] <idp>
```

## bp workspace emoji

Gérer les emojis personnalisés, écrits :code:.

Pour les admins de l’espace de travail ; les membres aussi, pour les leurs, quand ses réglages le permettent (workspace.custom_emoji_members).

## bp workspace emoji list

Lister les emojis personnalisés, avec leurs images.

En plus court : `bp workspace emoji ls`.

```sh
bp workspace emoji list [options]
```

## bp workspace emoji add

Ajouter un emoji personnalisé.

```sh
bp workspace emoji add [options] <code> <fichier>
```

Le code a de 2 à 32 lettres minuscules, chiffres, \_ ou -. L’image est un JPEG, PNG, WebP ou GIF carré et fixe, de 32 à 512 pixels de côté, de 256 Ko au plus ; - la lit sur stdin. Un emoji ne se modifie jamais, il se supprime seulement.

## bp workspace emoji delete

Supprimer un emoji personnalisé.

En plus court : `bp workspace emoji rm`.

```sh
bp workspace emoji delete [options] <code>
```

Les réactions avec lui partent aussi, et son code ne pourra plus jamais servir.

## bp workspace encryption

Ce que l’espace de travail permet pour ses discussions privées, chiffrées de bout en bout.

En plus court : `bp workspace enc`.

## bp workspace encryption get

Afficher si les discussions privées sont permises, et comment leurs clés se récupèrent.

```sh
bp workspace encryption get [options]
```

## bp workspace encryption set

Changer ce que l’espace de travail permet pour ses discussions privées.

```sh
bp workspace encryption set [options]
```

Pour les administrateurs de l’espace de travail. Sans discussions privées, aucune ne peut être créée, et celles qui existent ne peuvent pas être utilisées tant qu’elles ne sont pas à nouveau permises ; rien n’est supprimé. La force du mot de passe maître compte pour ceux choisis ensuite.

| Option                        | Rôle                                                                                                                            |
| ----------------------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| `--private-chats <on ou off>` | permet les discussions directes, les groupes et les canaux privés : on ou off                                                   |
| `--recovery <on ou off>`      | laisse les membres retrouver leurs discussions privées depuis la sauvegarde des clés, sans aucun de leurs appareils : on ou off |
| `--min-entropy <bits>`        | la force que doit avoir le mot de passe maître des sauvegardes de clés, en bits                                                 |

## bp workspace read-first

Les pages que les nouveaux venus lisent en premier : de l’espace de travail, d’un groupe ou d’un projet.

En plus court : `bp workspace rf`.

La liste de l’espace de travail par défaut ; `--group` pour un groupe de membres, `--project` pour les membres d’un projet. Épingler, désépingler et ordonner demandent un admin de l’espace de travail.

## bp workspace read-first list

Lister les pages à lire en premier, dans leur ordre.

En plus court : `bp workspace read-first ls`.

```sh
bp workspace read-first list [options]
```

| Option                   | Rôle                                                                                               |
| ------------------------ | -------------------------------------------------------------------------------------------------- |
| `--group <groupe>`       | les pages de ce groupe de membres                                                                  |
| `--project, -p <projet>` | les pages des membres de ce projet                                                                 |
| `--all`                  | toutes les pages épinglées, celles que je ne peux pas ouvrir aussi (admins de l’espace de travail) |

## bp workspace read-first pin

Ajouter des pages à lire en premier, en fin de liste.

```sh
bp workspace read-first pin [options] <page...>
```

| Option                   | Rôle                               |
| ------------------------ | ---------------------------------- |
| `--group <groupe>`       | les pages de ce groupe de membres  |
| `--project, -p <projet>` | les pages des membres de ce projet |

## bp workspace read-first unpin

Retirer des pages des pages à lire en premier.

```sh
bp workspace read-first unpin [options] <page...>
```

| Option                   | Rôle                               |
| ------------------------ | ---------------------------------- |
| `--group <groupe>`       | les pages de ce groupe de membres  |
| `--project, -p <projet>` | les pages des membres de ce projet |

## bp workspace read-first order

Ordonner les pages à lire en premier.

```sh
bp workspace read-first order [options] <page...>
```

Les pages données passent en premier, dans cet ordre ; les autres pages épinglées gardent leur ordre après elles.

| Option                   | Rôle                               |
| ------------------------ | ---------------------------------- |
| `--group <groupe>`       | les pages de ce groupe de membres  |
| `--project, -p <projet>` | les pages des membres de ce projet |
