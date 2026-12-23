---
title: Ranger des projets dans un groupe
description: Ce qu’est un groupe de projets, comment en créer un, et ce que ses projets partagent, des membres aux étiquettes et aux statuts.
sidebar: { order: 10 }
translationOf: '301559acea07'
---

Ajoutez une personne à dix projets d’un coup, et donnez-leur à tous les mêmes étiquettes et les mêmes étapes.

## Qu’est-ce qu’un groupe de projets ?

Un **groupe de projets** est un tiroir qui contient plusieurs projets : ceux d’une équipe, d’un client ou d’un thème. Mais il fait plus que ranger. Ce que vous réglez sur le tiroir vaut pour chaque projet à l’intérieur :

- ses **membres** sont membres de chaque projet ;
- ses **administrateurs** sont administrateurs de chaque projet ;
- ses **étiquettes** servent dans chaque projet ;
- ses **statuts des tâches** sont ceux de chaque projet, sauf si le projet préfère les siens.

> [!NOTE]
> Un groupe de projets contient des **projets**. Un **groupe** de l’espace de travail réunit des **personnes**, pour leur donner accès à des documents. Un **groupe de discussion** est une conversation. Ce sont trois choses différentes.

## Avant de commencer

- **Pour créer un groupe**, il faut être administrateur de l’espace de travail.
- **Pour le gérer**, il faut être l’un de ses administrateurs, ou administrateur de l’espace de travail. Ses administrateurs peuvent aussi y créer des projets.

## Créer un groupe

1. Cliquez sur **Projets** dans la barre d’icônes, puis sur **Groupes de projets** dans le menu.
2. Cliquez sur **Créer un groupe de projets**.
3. Tapez un **Nom**, et si vous voulez une **Description** et une **Icône**.
4. Activez **Privé** si seuls ses membres et les administrateurs de l’espace de travail doivent voir le groupe.
5. Cliquez sur **Créer**. Vous en êtes le premier administrateur.

## Le remplir

Sur la page du groupe, les boutons du haut ouvrent :

- **Nouveau projet dans ce groupe**, pour en créer un. Pour un projet qui existe, voyez [Déplacer un projet](../archive-move-delete/) ;
- **Membres** : ajoutez quelqu’un avec **Ajouter un membre au groupe**. La personne rejoint aussitôt tous ses projets ;
- **Étiquettes** : elles marchent comme dans [un projet](../labels/) ;
- **Statuts des tâches** : ils marchent comme dans [un projet](../task-statuses/) ;
- **Modifier le groupe** : son nom, sa description, son icône et sa confidentialité.

## La personne vient du groupe, ou du projet ?

On peut être dans un projet de deux façons :

| On l’a ajoutée… | Elle est dans…             | Pour la retirer      |
| --------------- | -------------------------- | -------------------- |
| au **groupe**   | tous les projets du groupe | Retirez-la du groupe |
| au **projet**   | ce projet seulement        | Retirez-la du projet |

Si les deux sont vrais, la retirer de l’un lui laisse l’autre. La liste des membres d’un projet dit d’où vient chaque personne : « Membre par le groupe ».

## Un exemple

Acme organise trois événements par an. Alice crée le groupe « Événements », avec Zoé comme administratrice et Karim comme membre. Elle y ajoute l’étiquette `sujet`, et les statuts « En cours » et « À vérifier ». Quand Zoé crée le projet « Portes ouvertes » dans le groupe, tout est là : l’équipe, les étiquettes, les étapes. Une personne arrive en stage pour l’été : Zoé l’ajoute au groupe, et elle voit les trois projets.

## Essayez vous-même

Si vous êtes administrateur de l’espace de travail :

1. Créez le groupe « Groupe test », avec **Privé** activé. N’ajoutez personne.
2. Cliquez sur **Nouveau projet dans ce groupe**, nommez-le « Test 2 », et créez-le.
3. Ouvrez ses **Membres** : vous y portez la mention « Admin par le groupe ».

Pour revenir en arrière, supprimez le projet, puis le groupe.

Sinon, cliquez sur **Groupes de projets** dans le menu, et ouvrez-en un : quels projets contient-il ?

## Aller plus loin

- **Un seul groupe** au plus par projet, et pas de groupe dans un groupe.
- **Un groupe ne cache pas ses projets.** Un projet qui n’est pas privé reste visible de tout l’espace de travail, même dans un groupe privé. Dans ce cas, les autres voient le nom du groupe, mais ne peuvent pas l’ouvrir.
- **Statuts** : un projet créé dans le groupe utilise ceux du groupe. L’option **Utiliser les statuts du groupe**, dans les réglages d’un projet, le change. Voyez [Choisir les étapes du travail](../task-statuses/).
- **Les noms d’étiquettes** sont uniques dans le groupe et ses projets, pour que `catégorie::valeur` veuille toujours dire la même chose.
- **Dans le menu**, chaque groupe est une section, avec vos favoris et ses projets actifs récemment. **Plus dans ce groupe** ouvre le reste.
- **Supprimer un groupe**, dans **Modifier le groupe**, ne supprime aucun de ses projets. Ils restent, sans groupe, avec une copie des étiquettes qu’ils utilisent, et des statuts s’ils s’en servaient. Mais les personnes qui n’en étaient membres que par le groupe perdent leur accès.

## Ça ne marche pas

| Vous voyez                                        | Pourquoi, et que faire                                                                                                                               |
| ------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| Pas le menu ou le bouton nommé ici                | Le menu est replié, ou les boutons sont des icônes : voyez [Si le menu ou un bouton est caché](../../start/tour/#si-le-menu-ou-un-bouton-est-caché). |
| Pas de bouton **Créer un groupe de projets**      | Vous n’êtes pas administrateur de l’espace de travail.                                                                                               |
| « Ce droit d’admin vient du groupe de projets »   | Changez-le dans les membres du groupe : le message y mène.                                                                                           |
| Un projet du groupe n’est pas dans la liste       | Il est privé et vous n’en êtes pas membre, ou il est archivé : choisissez **Projets archivés**.                                                      |
| « Un groupe de projets avec ce nom existe déjà. » | Choisissez un autre nom. L’autre groupe est peut-être privé, si bien que vous ne le voyez pas.                                                       |

## Et ensuite ?

- [Déplacer un projet dans un groupe](../archive-move-delete/)
- [Créer un projet](../create-a-project/)
