---
title: Partager une page ou un dossier
description: Choisir qui peut voir, commenter, modifier ou gérer une page ou un dossier, et comprendre ce qui vient du dossier.
sidebar: { order: 3 }
translationOf: 'f89b9c648ae7'
---

Décidez qui peut lire une page, et qui peut la changer.

## Qu’est-ce qu’un accès ?

Un **accès** est un droit donné à quelqu’un sur une page ou un dossier, comme la clé d’une pièce. Il y en a quatre, et chacun comprend les précédents :

| Accès              | Ce qu’il permet                                                                      |
| ------------------ | ------------------------------------------------------------------------------------ |
| **Peut voir**      | Lire, exporter, suivre, copier le lien                                               |
| **Peut commenter** | Aussi [commenter](../comment-on-a-page/), et approuver ou demander des modifications |
| **Peut modifier**  | Aussi changer le texte, le nom, le statut et les étiquettes, et ajouter à un dossier |
| **Peut gérer**     | Aussi déplacer, mettre à la corbeille, lier à un projet, et choisir qui a accès      |

## D’où vient l’accès

**Du dossier.** Une page prend les accès du dossier où elle est, et ce dossier prend ceux du dossier au-dessus. Partagez un dossier une fois, et toutes ses pages suivent.

**De la page elle-même.** Vous pouvez ajouter des personnes sur une seule page : elles s’ajoutent à celles du dossier.

**Deux sortes de personnes peuvent toujours gérer une page** : ses **propriétaires**, dont le premier est la personne qui l’a créée, et les administrateurs de l’espace de travail.

```mermaid
flowchart LR
    F["Dossier Communication<br/>Tout le monde peut modifier"] --> P["Programme de la journée<br/>Tout le monde peut modifier"]
    F --> B["Budget, restreint<br/>Seulement Alice et Karim"]
```

## Avant de commencer

Il vous faut **Peut gérer** sur la page ou le dossier. Sinon, la même fenêtre vous montre qui a accès, sans vous laisser rien changer.

## Partager

1. Ouvrez le menu **⋯** de la page ou du dossier, et choisissez **Partager**.
2. Sous **Donner l’accès à**, choisissez ce que les personnes pourront faire : **Peut voir**, par exemple.
3. Tapez un nom, et cliquez dessus dans la liste. Vous pouvez choisir :
    - un **membre** ;
    - un **groupe** de membres ;
    - les **membres** ou les **administrateurs** d’un projet ;
    - les **participants** d’une discussion ;
    - **Tout l’espace de travail**, ou les **Administrateurs de l’espace de travail**.
4. Cliquez sur **Enregistrer les accès**. Rien ne change avant cela.

Envoyez-leur ensuite le lien : **Copier le lien**, dans le même menu **⋯**. Le lien seul n’ouvre rien : il ne sert qu’aux personnes qui ont accès. BusyPeople ne leur dit pas que vous avez partagé la page.

![La fenêtre « Accès à Programme de la journée » : les personnes ayant accès, une recherche pour en ajouter, ce qui est hérité du dossier, et les propriétaires.](../../../../assets/screenshots/fr/documents/share-light.webp)
![La fenêtre « Accès à Programme de la journée » : les personnes ayant accès, une recherche pour en ajouter, ce qui est hérité du dossier, et les propriétaires.](../../../../assets/screenshots/fr/documents/share-dark.webp)

Pour changer l’accès de quelqu’un, choisissez-en un autre sur sa ligne. Pour le retirer, cliquez sur la croix. Cliquez de nouveau sur **Enregistrer les accès**.

## Réserver une page à quelques personnes

1. Dans la fenêtre **Partager**, activez **Restreint**.
2. Ajoutez les personnes qui doivent garder un accès.
3. Cliquez sur **Enregistrer les accès**.

Ce qui vient du dossier ne compte plus : seules les personnes de la liste ont accès, avec les propriétaires et les administrateurs de l’espace de travail. Un petit cadenas marque la page dans l’arborescence.

## Changer les propriétaires

En bas de la fenêtre, **Ajouter un propriétaire…** en ajoute un, et la croix en retire un, aussitôt. Une page garde toujours au moins un propriétaire. Ajoutez quelqu’un avant de quitter une équipe, pour que la page ne reste pas sans personne pour s’en occuper.

## Un exemple

Alice partage le dossier « Communication » avec **Tout l’espace de travail**, en **Peut modifier**. Zoé et Karim peuvent maintenant écrire dans toutes ses pages. Elle y ajoute ensuite la page « Budget », mais active **Restreint** et n’ajoute que Karim, en **Peut voir**. Zoé ne voit plus « Budget » dans l’arborescence.

## Essayez vous-même

1. Créez la page « Test », au premier niveau de **Documents**.
2. Ouvrez **Partager**. Sous **Personnes ayant accès**, vous voyez **Tout l’espace de travail**, **Peut voir**.
3. Retirez cette ligne, et cliquez sur **Enregistrer les accès**.

La page n’est plus qu’à vous, et aux administrateurs de l’espace de travail. Pour ranger, mettez-la à la corbeille.

## Aller plus loin

- **Au départ**, tout l’espace de travail peut voir ce qui est créé au premier niveau. Dans un dossier, une page prend les accès du dossier.
- **Le plus fort l’emporte** : une personne qui peut voir par le dossier et modifier par un groupe peut modifier.
- **Le dossier d’un projet** a toujours ses propres accès : les membres du projet peuvent modifier, ses administrateurs peuvent gérer. Vous pouvez ajouter des personnes, pas retirer celles-ci.
- **Lier à un projet** permet aux membres du projet de voir la page. La ligne porte la mention **Lien au projet**, et disparaît avec le lien.
- **Un groupe, un projet ou une discussion** garde ses accès à jour : qui y entre les reçoit, qui en sort les perd.
- **Limite** : 100 lignes sur une page ou un dossier. Au-delà, prenez un groupe.
- **Pour les personnes sans compte**, voyez [Inviter une personne externe](../invite-someone-external/).

## Ça ne marche pas

| Vous voyez                                                 | Pourquoi, et que faire                                                                                     |
| ---------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- |
| « Cette page n’existe pas, ou vous n’y avez pas accès. »   | La page a été supprimée, ou n’est pas partagée avec vous. Demandez à la personne qui vous a donné le lien. |
| Quelqu’un voit encore la page après que vous l’avez retiré | Son accès vient d’ailleurs : du dossier, d’un groupe, d’un projet. Regardez sous **Hérités**.              |
| Vous ne pouvez rien changer dans la fenêtre                | Vous n’avez pas **Peut gérer**. **Votre accès**, en haut, dit ce que vous avez.                            |
| **Restreint** ne peut pas être changé                      | C’est le dossier d’un projet : il a toujours ses propres accès.                                            |

## Et ensuite ?

- [Inviter une personne externe sur une page](../invite-someone-external/)
- [Commenter une page](../comment-on-a-page/)
