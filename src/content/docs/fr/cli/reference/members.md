---
# Written by `pnpm commands` from the help of bp: don’t edit it.
title: 'bp members'
description: 'Lister les membres de l’espace de travail, les inviter, les modifier et les retirer.'
editUrl: false
sidebar: { order: 28 }
translationOf: 'dddcccf58ef6'
---

Lister les membres de l’espace de travail, les inviter, les modifier et les retirer.

En plus court : `bp mb`.

Un membre se désigne par son e-mail, son nom quand personne d’autre ne le porte, son id, ou me. Tout sauf list et show est réservé aux admins de l’espace de travail. Mon propre profil est dans `bp me`.

| Commande                                                  | Rôle                                                                      |
| --------------------------------------------------------- | ------------------------------------------------------------------------- |
| [`bp members list`](#bp-members-list)                     | Lister les membres, par nom                                               |
| [`bp members show`](#bp-members-show)                     | Afficher un membre                                                        |
| [`bp members invite`](#bp-members-invite)                 | Inviter des personnes dans l’espace de travail                            |
| [`bp members update`](#bp-members-update)                 | Modifier les noms et le poste d’un membre                                 |
| [`bp members remove`](#bp-members-remove)                 | Retirer des membres de l’espace de travail                                |
| [`bp members admin`](#bp-members-admin)                   | Rendre des membres admins de l’espace de travail, ou leur retirer ce rôle |
| [`bp members admin grant`](#bp-members-admin-grant)       | Rendre des membres admins de l’espace de travail                          |
| [`bp members admin revoke`](#bp-members-admin-revoke)     | Retirer le rôle d’admin de membres ; pas le mien                          |
| [`bp members resend`](#bp-members-resend)                 | Renvoyer l’invitation de membres qui n’ont jamais choisi de mot de passe  |
| [`bp members sign-out`](#bp-members-sign-out)             | Terminer les sessions de membres dans l’espace de travail                 |
| [`bp members picture`](#bp-members-picture)               | Définir ou retirer la photo d’un membre                                   |
| [`bp members picture set`](#bp-members-picture-set)       | Définir la photo d’un membre                                              |
| [`bp members picture remove`](#bp-members-picture-remove) | Retirer la photo de membres                                               |

## bp members list

Lister les membres, par nom.

En plus court : `bp members ls`.

```sh
bp members list [options] [recherche]
```

Les mots de la recherche, de 3 caractères ou plus, sont cherchés dans les noms et les e-mails. En mode interactif, une vue : Entrée affiche un membre et, pour les admins, e le modifie, a le rend admin ou lui retire ce rôle, i renvoie son invitation, x le déconnecte, d le retire.

| Option                 | Rôle                                                                                                    |
| ---------------------- | ------------------------------------------------------------------------------------------------------- |
| `--limit, -L <nombre>` | affiche au plus ce nombre d’éléments (par défaut : 30)                                                  |
| `--all`                | affiche tous les éléments, en récupérant toutes les pages                                               |
| `--role <rôle>`        | seulement ceux de ce rôle : admin ou member                                                             |
| `--status <statut>`    | seulement ceux de ce statut : active, invited (pas encore de mot de passe) ou disabled (par l’instance) |
| `--group, -g <groupe>` | seulement ceux de ce groupe                                                                             |
| `--bots`               | les bots des intégrations, au lieu des personnes                                                        |
| `--sort <name>`        | trie par name, joined (les derniers arrivés d’abord) ou role (les admins d’abord)                       |

## bp members show

Afficher un membre.

```sh
bp members show [options] <membre>
```

## bp members invite

Inviter des personnes dans l’espace de travail.

En plus court : `bp members add`.

```sh
bp members invite [options] <e-mail>...
```

Chacune avec son nom, comme dans un e-mail : "Ada Lovelace \<ada@example.com>" ; pour une seule personne, `--first-name` et `--last-name` le donnent aussi. Un e-mail les invite à choisir un mot de passe, ou prévient celles qui ont un compte qu’elles ont été ajoutées. Quand l’instance n’envoie pas d’e-mails, bp affiche le lien à leur donner. Un membre retiré revient avec ses projets et ses discussions.

| Option                   | Rôle                                                                                 |
| ------------------------ | ------------------------------------------------------------------------------------ |
| `--first-name <prénom>`  | leur prénom                                                                          |
| `--last-name <nom>`      | leur nom de famille                                                                  |
| `--position <poste>`     | leur poste, comme Designer                                                           |
| `--role <rôle>`          | leur rôle : member (par défaut) ou admin                                             |
| `--group, -g <groupe>`   | les ajoute à ce groupe ; répétable                                                   |
| `--project, -p <projet>` | les ajoute à ce projet ; répétable                                                   |
| `--locale <langue>`      | la langue d’un nouveau compte, comme fr_FR ; par défaut celle de l’espace de travail |

## bp members update

Modifier les noms et le poste d’un membre.

En plus court : `bp members edit`.

```sh
bp members update [options] <membre>
```

Seul ce qui est donné change ; une valeur vide l’efface, sauf pour le prénom et le nom : `--position` "". Sans option en mode interactif, un formulaire les a tous.

| Option                   | Rôle                       |
| ------------------------ | -------------------------- |
| `--first-name <prénom>`  | leur prénom                |
| `--last-name <nom>`      | leur nom de famille        |
| `--middle-name <prénom>` | leur deuxième prénom       |
| `--nickname <surnom>`    | leur surnom                |
| `--title <titre>`        | leur titre, comme Dr       |
| `--position <poste>`     | leur poste, comme Designer |

## bp members remove

Retirer des membres de l’espace de travail.

En plus court : `bp members rm`.

```sh
bp members remove [options] <membre>...
```

Ils perdent l’accès ; leur compte, leurs autres espaces de travail et ce qu’ils ont écrit restent, et les réinviter leur rend leurs projets et leurs discussions. Un admin se voit d’abord retirer son rôle : `bp mb admin revoke`.

## bp members admin

Rendre des membres admins de l’espace de travail, ou leur retirer ce rôle.

Les admins gèrent l’espace de travail : ses réglages, ses membres, ses intégrations. `bp mb ls` `--role` admin les liste.

## bp members admin grant

Rendre des membres admins de l’espace de travail.

```sh
bp members admin grant [options] <membre>...
```

## bp members admin revoke

Retirer le rôle d’admin de membres ; pas le mien.

```sh
bp members admin revoke [options] <membre>...
```

## bp members resend

Renvoyer l’invitation de membres qui n’ont jamais choisi de mot de passe.

```sh
bp members resend [options] <membre>...
```

Au plus une fois par heure ; les liens déjà envoyés marchent toujours. Quand l’instance n’envoie pas d’e-mails, bp affiche le lien à leur donner.

## bp members sign-out

Terminer les sessions de membres dans l’espace de travail.

```sh
bp members sign-out [options] <membre>...
```

Sur tous leurs appareils, qui en affichent la raison ; un e-mail les prévient aussi. Ils peuvent se reconnecter. Ma propre session en cours reste.

## bp members picture

Définir ou retirer la photo d’un membre.

En plus court : `bp members pic`.

## bp members picture set

Définir la photo d’un membre.

```sh
bp members picture set [options] <membre> <fichier>
```

Une image JPEG, PNG, WebP ou GIF carrée, de 128 à 2048 pixels de côté, de 5 Mo au maximum ; - la lit sur l’entrée standard.

## bp members picture remove

Retirer la photo de membres.

En plus court : `bp members picture rm`.

```sh
bp members picture remove [options] <membre>...
```

Une notification leur est envoyée.
