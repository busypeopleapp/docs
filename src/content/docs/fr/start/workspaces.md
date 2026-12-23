---
title: Espaces de travail et adresses
description: Ce qu’est un espace de travail, comment trouver l’adresse du vôtre, et qui y fait quoi.
sidebar: { order: 2 }
translationOf: '28f20f58b025'
---

Un **espace de travail** est le lieu propre à votre équipe dans BusyPeople. Il a ses membres, ses projets, ses documents, ses discussions et ses agendas. Ce qui se passe dans un espace de travail y reste : les membres d’un autre ne le voient pas.

Une entreprise, une école ou une association a en général un seul espace de travail pour tout le monde.

## L’adresse de votre espace de travail

Chaque espace de travail a sa propre adresse, que vous tapez dans votre navigateur. Elle ressemble à ceci :

`https://acme.example.com`

- `acme` est le nom court de l’espace de travail ;
- `example.com` est le domaine où BusyPeople est installé.

Ce sont des exemples : le vôtre a d’autres noms.

### Trouver votre adresse

- **Vous avez une invitation :** ouvrez son lien, et regardez la barre d’adresse de votre navigateur. Ce qui précède le premier `/` est l’adresse de votre espace de travail.
- **Vous êtes déjà connecté sur un autre appareil :** regardez sa barre d’adresse.
- **Vous n’avez ni l’un ni l’autre :** demandez à un administrateur, ou à un collègue qui utilise BusyPeople.

> [!TIP]
> Ajoutez l’adresse aux favoris de votre navigateur : vous en aurez besoin tous les jours.

## Instance, espace de travail, projet : qu’est-ce qui contient quoi

Pensez à un immeuble :

- l’**instance** est l’immeuble : une installation de BusyPeople, sur un domaine ;
- un **espace de travail** en est un étage, avec sa propre porte : son adresse ;
- les **projets**, les **documents**, les **discussions** et les **agendas** sont les pièces de cet étage.

```mermaid
flowchart TD
  I["Instance<br/>example.com"] --> A["Espace de travail Acme<br/>acme.example.com"]
  I --> B["Espace de travail Chorale<br/>choir.example.com"]
  A --> P[Projets]
  A --> D[Documents]
  A --> C[Discussions]
  A --> K[Agendas]
```

Au quotidien, il vous suffit de connaître votre espace de travail. L’instance concerne les personnes qui installent et entretiennent BusyPeople.

## Si vous appartenez à plusieurs espaces de travail

Vous pouvez être membre de plusieurs espaces de travail de la même instance, par exemple celui de votre entreprise et celui de votre chorale.

| Commun à tous                              | Propre à chacun                                                 |
| ------------------------------------------ | --------------------------------------------------------------- |
| Votre adresse e-mail et votre mot de passe | Les projets, les documents, les discussions et les agendas      |
| Votre langue et votre fuseau horaire       | Votre nom et votre poste, tels que les autres les voient        |
| Vos seconds facteurs                       | Vos notifications, et les e-mails que vous recevez à leur sujet |

Pour passer de l’un à l’autre, ouvrez son adresse. Pour voir la liste des vôtres, ouvrez `admin.` suivi du domaine, par exemple `https://admin.example.com`, et connectez-vous avec votre mot de passe.

> [!NOTE]
> La page de connexion de cette adresse dit que vous vous connectez en tant qu’administrateur d’instance. Vous pouvez vous y connecter même si vous ne l’êtes pas : vous voyez alors **Vos espaces de travail**. Les administrateurs d’instance voient à la place leurs écrans d’administration.

Les espaces de travail de deux instances différentes n’ont rien en commun : vous avez un compte sur chacune, avec son propre mot de passe.

## Qui fait quoi

| Qui                                       | Ce qu’il fait                                                                                                      |
| ----------------------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| **Membre**                                | Travaille dans l’espace de travail : tâches, pages, discussions, appels, événements                                |
| **Administrateur de projet**              | Gère un projet : ses réglages et ses membres                                                                       |
| **Administrateur de l’espace de travail** | Gère l’espace de travail : ajoute et retire des membres, crée des canaux, choisit les réglages                     |
| **Administrateur de l’instance**          | Gère l’installation : crée les espaces de travail, et décide de ce qu’ils peuvent utiliser                         |
| **Personne externe**, ou **invité**       | N’a pas de compte. Quelqu’un l’a invitée par e-mail à une page, un appel ou un événement, et elle ne voit que cela |

Une même personne peut avoir plusieurs de ces rôles : un administrateur de l’espace de travail en est aussi membre.

**À qui demander ?** Pour rejoindre un projet, demandez à l’un de ses administrateurs. Pour tout ce qui touche à votre accès ou à un menu absent, demandez à un administrateur de l’espace de travail.

Vous en êtes un vous-même ? Voyez [S’occuper d’un espace de travail](../../workspace/look-after-a-workspace/), ou [S’occuper d’une instance](../../instance/look-after-an-instance/).

## Essayez vous-même

Repérez-vous dans votre propre espace de travail, en deux minutes :

1. Ouvrez votre espace de travail, et lisez son adresse dans la barre d’adresse. Quelle partie est son nom court ? Quelle partie est le domaine ?
2. Remplacez le nom court par `admin`, gardez le domaine, et ouvrez cette adresse. Avec `acme.example.com`, vous tapez `admin.example.com`.
3. Connectez-vous avec votre mot de passe.

Vous voyez **Vos espaces de travail**, avec dans la liste celui d’où vous venez. Cliquez dessus pour y revenir.

## Aller plus loin

- **Votre compte appartient à l’instance.** Changer votre mot de passe, votre langue ou vos seconds facteurs dans un espace de travail les change dans tous les autres de cette instance.
- **La connexion est séparée.** Chaque espace de travail a son adresse et ses moyens de se connecter : vous vous connectez donc à chacun.
- **En quitter un ne change rien aux autres.** Si un administrateur vous retire d’un espace de travail, vos messages, vos tâches et vos événements y restent, et vos autres espaces de travail ne sont pas concernés.
- **Un espace de travail peut être renommé.** Son adresse ne change pas avec son nom : seul un administrateur de l’instance peut changer l’adresse.

## Quand un espace de travail ne s’ouvre pas normalement

- **« Cet espace de travail est en lecture seule. »** Vous pouvez lire et exporter son contenu, mais pas le modifier.
- **« Cet espace de travail est verrouillé »** Son contenu n’est pas disponible pour le moment. Vous pouvez quand même exporter vos données.

Dans les deux cas, demandez à l’administrateur de l’espace de travail.

## Et ensuite ?

- [Activer votre compte](../activate-your-account/), si vous venez d’être invité
- [Se connecter](../sign-in/), si vous avez déjà un mot de passe
- [Trouver ce qui ne va pas](../../fix/find-the-problem/), quand quelque chose ne marche pas
