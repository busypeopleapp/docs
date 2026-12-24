---
# Written by `pnpm commands` from the help of bp: don’t edit it.
title: 'bp me'
description: 'Afficher mon profil, et gérer mon compte : mot de passe, seconds facteurs, sessions, apps, données.'
editUrl: false
sidebar: { order: 25 }
translationOf: 'ce86fa687070'
---

Afficher mon profil, et gérer mon compte : mot de passe, seconds facteurs, sessions, apps, données.

Seule, affiche mon profil dans cet espace de travail. Mon identité de chiffrement et mes appareils sont dans `bp e2ee`, mon statut dans `bp presence`.

| Commande                                                  | Rôle                                                                                         |
| --------------------------------------------------------- | -------------------------------------------------------------------------------------------- |
| [`bp me update`](#bp-me-update)                           | Changer mon poste dans l’espace de travail, ma langue et mon fuseau horaire                  |
| [`bp me picture`](#bp-me-picture)                         | Définir ou retirer ma photo dans cet espace de travail                                       |
| [`bp me picture set`](#bp-me-picture-set)                 | Définir ma photo                                                                             |
| [`bp me picture delete`](#bp-me-picture-delete)           | Retirer ma photo                                                                             |
| [`bp me password`](#bp-me-password)                       | Changer mon mot de passe, ou en définir un premier                                           |
| [`bp me confirm`](#bp-me-confirm)                         | Confirmer que c’est moi, pour les changements qui demandent une connexion récente            |
| [`bp me sessions`](#bp-me-sessions)                       | Voir où je suis connecté, et terminer des sessions                                           |
| [`bp me sessions list`](#bp-me-sessions-list)             | Lister mes sessions : celle-ci d’abord, puis les dernières utilisées                         |
| [`bp me sessions end`](#bp-me-sessions-end)               | Terminer une de mes sessions : elle est déconnectée tout de suite                            |
| [`bp me sessions end-others`](#bp-me-sessions-end-others) | Terminer toutes mes sessions sauf celle-ci, dans tous les espaces de travail                 |
| [`bp me mfa`](#bp-me-mfa)                                 | Gérer mes seconds facteurs : app d’authentification, clés de sécurité, codes de récupération |
| [`bp me mfa list`](#bp-me-mfa-list)                       | Lister mes seconds facteurs, et les navigateurs qui en sont dispensés                        |
| [`bp me mfa totp`](#bp-me-mfa-totp)                       | Ajouter une app d’authentification                                                           |
| [`bp me mfa recovery-codes`](#bp-me-mfa-recovery-codes)   | Remplacer mes codes de récupération, et afficher les nouveaux                                |
| [`bp me mfa delete`](#bp-me-mfa-delete)                   | Retirer un second facteur, ou ne plus faire confiance à un navigateur                        |
| [`bp me identities`](#bp-me-identities)                   | Gérer les fournisseurs de connexion associés à mon compte                                    |
| [`bp me identities list`](#bp-me-identities-list)         | Lister les fournisseurs associés à mon compte                                                |
| [`bp me identities unlink`](#bp-me-identities-unlink)     | Dissocier un fournisseur : il ne permet plus de me connecter                                 |
| [`bp me apps`](#bp-me-apps)                               | Gérer les apps que j’ai connectées à cet espace de travail                                   |
| [`bp me apps list`](#bp-me-apps-list)                     | Lister mes apps connectées, les plus récentes d’abord                                        |
| [`bp me apps calls`](#bp-me-apps-calls)                   | Lister ce qu’une app a fait en mon nom, le plus récent d’abord                               |
| [`bp me apps disconnect`](#bp-me-apps-disconnect)         | Déconnecter une app : elle perd ses accès tout de suite                                      |
| [`bp me setup`](#bp-me-setup)                             | Afficher ce qu’il me reste à configurer dans cet espace de travail                           |
| [`bp me export`](#bp-me-export)                           | Obtenir une copie de mes données dans cet espace de travail                                  |
| [`bp me export create`](#bp-me-export-create)             | Demander un export de mes données                                                            |
| [`bp me export list`](#bp-me-export-list)                 | Lister mes exports, de tous les espaces de travail, les plus récents d’abord                 |
| [`bp me export download`](#bp-me-export-download)         | Télécharger un export : le dernier qui est prêt, ou celui donné                              |
| [`bp me erase`](#bp-me-erase)                             | Quitter cet espace de travail pour de bon, et y effacer mes données                          |

## bp me update

Changer mon poste dans l’espace de travail, ma langue et mon fuseau horaire.

```sh
bp me update [options]
```

Le poste est celui de l’espace de travail ; la langue, celle des e-mails et des flux de calendrier, et le fuseau horaire me suivent dans tous mes espaces de travail. Une valeur vide efface le poste, ou prend le fuseau horaire de l’appareil : `--position` "". Mon nom est changé par les admins de l’espace de travail.

| Option                | Rôle                                                    |
| --------------------- | ------------------------------------------------------- |
| `--position <valeur>` | ce que je fais dans l’espace de travail, comme Designer |
| `--locale <langue>`   | la langue dans laquelle BusyPeople m’écrit, comme fr_FR |
| `--timezone <fuseau>` | mon fuseau horaire, comme Europe/Paris                  |

## bp me picture

Définir ou retirer ma photo dans cet espace de travail.

En plus court : `bp me pic`.

## bp me picture set

Définir ma photo.

```sh
bp me picture set [options] <fichier>
```

Une image JPEG, PNG, WebP ou GIF carrée, de 128 à 2048 pixels de côté, de 5 Mo au maximum ; - la lit sur l’entrée standard.

## bp me picture delete

Retirer ma photo.

En plus court : `bp me picture rm`.

```sh
bp me picture delete [options]
```

## bp me password

Changer mon mot de passe, ou en définir un premier.

En plus court : `bp me pw`.

```sh
bp me password [options]
```

Demande le mot de passe actuel et le nouveau, jamais pris sur la ligne de commande : avec `--stdin`, ce sont la première et la deuxième ligne de l’entrée standard (le nouveau seul pour un compte sans mot de passe). Mes autres sessions se terminent, sauf avec `--keep-sessions` ; celle-ci reste.

| Option            | Rôle                                        |
| ----------------- | ------------------------------------------- |
| `--stdin`         | lit les mots de passe sur l’entrée standard |
| `--keep-sessions` | garde mes autres sessions ouvertes          |

## bp me confirm

Confirmer que c’est moi, pour les changements qui demandent une connexion récente.

```sh
bp me confirm [options]
```

Valable cinq minutes. Dans un terminal, ces changements la demandent d’eux-mêmes ; un script lance d’abord cette commande, avec mon mot de passe (`--stdin`) ou un code de mon app d’authentification (`--code`). Sinon, le navigateur la demande, avec n’importe laquelle de mes méthodes de connexion.

| Option          | Rôle                                                                                               |
| --------------- | -------------------------------------------------------------------------------------------------- |
| `--stdin`       | lit mon mot de passe sur l’entrée standard                                                         |
| `--code <code>` | un code de mon app d’authentification                                                              |
| `--browser`     | confirme dans le navigateur, sans demander comment                                                 |
| `--no-browser`  | n’ouvre pas le navigateur : ouvrez le lien sur n’importe quel appareil, puis tapez le code affiché |

## bp me sessions

Voir où je suis connecté, et terminer des sessions.

En plus court : `bp me ss`.

Dans tous les espaces de travail. `bp auth logout` termine celle de ce bp.

## bp me sessions list

Lister mes sessions : celle-ci d’abord, puis les dernières utilisées.

En plus court : `bp me sessions ls`.

```sh
bp me sessions list [options]
```

| Option                 | Rôle                                                      |
| ---------------------- | --------------------------------------------------------- |
| `--limit, -L <nombre>` | affiche au plus ce nombre d’éléments (par défaut : 30)    |
| `--all`                | affiche tous les éléments, en récupérant toutes les pages |

## bp me sessions end

Terminer une de mes sessions : elle est déconnectée tout de suite.

```sh
bp me sessions end [options] <session>
```

## bp me sessions end-others

Terminer toutes mes sessions sauf celle-ci, dans tous les espaces de travail.

```sh
bp me sessions end-others [options]
```

Demande une connexion récente : voir `bp me confirm`.

## bp me mfa

Gérer mes seconds facteurs : app d’authentification, clés de sécurité, codes de récupération.

Les clés de sécurité et passkeys s’ajoutent dans l’app web : il leur faut un navigateur. Les changements demandent une connexion récente : voir `bp me confirm`.

## bp me mfa list

Lister mes seconds facteurs, et les navigateurs qui en sont dispensés.

En plus court : `bp me mfa ls`.

```sh
bp me mfa list [options]
```

## bp me mfa totp

Ajouter une app d’authentification.

```sh
bp me mfa totp [options]
```

Affiche un QR code à scanner avec l’app, et sa clé à taper à la place, puis demande un code affiché par l’app (une ligne de l’entrée standard dans les scripts). Mon premier facteur vient avec des codes de récupération, affichés seulement à ce moment-là.

| Option         | Rôle                                                                |
| -------------- | ------------------------------------------------------------------- |
| `--name <nom>` | le nom de l’app parmi mes facteurs (par défaut : Authenticator app) |

## bp me mfa recovery-codes

Remplacer mes codes de récupération, et afficher les nouveaux.

En plus court : `bp me mfa codes`.

```sh
bp me mfa recovery-codes [options]
```

## bp me mfa delete

Retirer un second facteur, ou ne plus faire confiance à un navigateur.

En plus court : `bp me mfa rm`.

```sh
bp me mfa delete [options] <facteur>
```

Par son nom ou son identifiant. Sans le dernier facteur, les codes de récupération et les navigateurs de confiance disparaissent aussi.

## bp me identities

Gérer les fournisseurs de connexion associés à mon compte.

En plus court : `bp me id`.

Un fournisseur s’associe dans l’app web, dans mes préférences, ou en se connectant avec lui.

## bp me identities list

Lister les fournisseurs associés à mon compte.

En plus court : `bp me identities ls`.

```sh
bp me identities list [options]
```

## bp me identities unlink

Dissocier un fournisseur : il ne permet plus de me connecter.

```sh
bp me identities unlink [options] <fournisseur>
```

Par son nom, ou l’identifiant de l’association. Mon dernier moyen de connexion ne peut pas être retiré : définissez d’abord un mot de passe.

## bp me apps

Gérer les apps que j’ai connectées à cet espace de travail.

Une app, comme un assistant, agit en mon nom avec les accès que je lui ai donnés. Elle se désigne par son nom, ou son identifiant.

## bp me apps list

Lister mes apps connectées, les plus récentes d’abord.

En plus court : `bp me apps ls`.

```sh
bp me apps list [options]
```

## bp me apps calls

Lister ce qu’une app a fait en mon nom, le plus récent d’abord.

```sh
bp me apps calls [options] <app>
```

| Option                 | Rôle                                                      |
| ---------------------- | --------------------------------------------------------- |
| `--limit, -L <nombre>` | affiche au plus ce nombre d’éléments (par défaut : 30)    |
| `--all`                | affiche tous les éléments, en récupérant toutes les pages |

## bp me apps disconnect

Déconnecter une app : elle perd ses accès tout de suite.

En plus court : `bp me apps rm`.

```sh
bp me apps disconnect [options] <app>
```

## bp me setup

Afficher ce qu’il me reste à configurer dans cet espace de travail.

```sh
bp me setup [options]
```

La liste de l’accueil de l’app web, chaque étape déduite de ce que j’ai fait. Un changement à la fois : passer une étape, la reprendre, masquer la liste (`--dismiss=false` l’affiche à nouveau), ou la recommencer.

| Option             | Rôle                       |
| ------------------ | -------------------------- |
| `--skip <étape>`   | passe cette étape          |
| `--unskip <étape>` | reprend cette étape passée |
| `--dismiss`        | masque la liste            |
| `--reset`          | recommence la liste        |

## bp me export

Obtenir une copie de mes données dans cet espace de travail.

Une archive ZIP de ce qui est à moi : profil, messages, tâches, pages, fichiers... Elle est prête en quelques minutes, et gardée 7 jours.

## bp me export create

Demander un export de mes données.

En plus court : `bp me export new`.

```sh
bp me export create [options]
```

Un e-mail et une notification préviennent quand il est prêt. Un par heure.

## bp me export list

Lister mes exports, de tous les espaces de travail, les plus récents d’abord.

En plus court : `bp me export ls`.

```sh
bp me export list [options]
```

## bp me export download

Télécharger un export : le dernier qui est prêt, ou celui donné.

En plus court : `bp me export dl`.

```sh
bp me export download [options] [export]
```

Dans le dossier courant, ou dans le fichier ou dossier de `--output` (- pour la sortie standard). Un fichier déjà présent est remplacé après confirmation (`--yes` dans les scripts).

| Option                  | Rôle                                                                        |
| ----------------------- | --------------------------------------------------------------------------- |
| `--output, -o <chemin>` | écrit dans ce chemin : un fichier, un dossier, ou - pour la sortie standard |

## bp me erase

Quitter cet espace de travail pour de bon, et y effacer mes données.

```sh
bp me erase [options]
```

Tout de suite, et pour de bon : mes messages et commentaires sont effacés, ce que j’étais seul à voir est supprimé, et ce que j’ai partagé (pages, tâches, événements) reste sans mon nom. Mon compte et mes autres espaces de travail restent. Exportez d’abord vos données avec `bp me export create`. La confirmation est double : une question, puis le slug de l’espace de travail à taper ; un script donne `--yes` et `--confirm`.

| Option             | Rôle                                                         |
| ------------------ | ------------------------------------------------------------ |
| `--confirm <slug>` | le slug de l’espace de travail, pour confirmer sans question |
