---
title: Viser un jalon
description: Ce qu’est un jalon, comment activer les jalons, en créer un, et y mettre des tâches.
sidebar: { order: 8 }
translationOf: 'ded1f9f9373c'
---

Découpez un long projet en étapes, et sachez ce qu’il reste à faire avant chacune.

## Qu’est-ce qu’un jalon ?

Le long d’une route, les bornes disent au voyageur où il en est. Dans un projet, un **jalon** est **une étape importante à atteindre**, avec les tâches qu’il faut et une date si vous voulez : « Programme publié », « Ouverture des portes ».

Un jalon n’est pas une tâche : personne ne le « fait ». On l’atteint quand ses tâches sont faites.

### Un jalon ou un sprint ?

|                           | Jalon                            | [Sprint](../sprints/)                               |
| ------------------------- | -------------------------------- | --------------------------------------------------- |
| **C’est…**                | un but                           | une période                                         |
| **On se demande…**        | « Que faut-il pour y arriver ? » | « Que faisons-nous ces deux prochaines semaines ? » |
| **Il finit…**             | quand il est atteint             | à sa date, quoi qu’on ait fait                      |
| **Ce qui n’est pas fini** | reste dans le jalon              | passe au sprint suivant                             |

Vous pouvez utiliser l’un, l’autre, les deux ou aucun.

## Avant de commencer

- **Pour activer les jalons, en créer ou en modifier un**, il faut être administrateur du projet, ou de l’espace de travail.
- **Pour y mettre une tâche**, être membre du projet suffit.

## Activer les jalons

Ils sont désactivés dans un nouveau projet, sauf si vous les avez activés à sa création.

1. Ouvrez le projet, et cliquez sur **Modifier le projet**.
2. Sous **Propriétés**, activez **Jalons**.
3. Cliquez sur **Enregistrer**.

Une carte **Jalons ouverts** apparaît dans l’onglet **Vue d’ensemble**.

## Créer un jalon

1. Dans **Vue d’ensemble**, cliquez sur la carte **Jalons ouverts**.
2. Cliquez sur **Nouveau jalon**.
3. Tapez un **Nom**, et si vous voulez une **Échéance** et une **Description** : que faut-il pour le dire atteint ?
4. Cliquez sur **Créer**.

## Y mettre des tâches

- **En créant une tâche**, choisissez-le dans le champ **Jalon**.
- **Sur la page d’une tâche**, changez **Jalon**, sur le côté.
- **Pour plusieurs tâches**, cochez-les dans la [liste](../filter-tasks/), puis choisissez le **Jalon**.

Une tâche a un seul jalon au plus. Ses sous-tâches le suivent.

## Le suivre, et le finir

Ouvrez le jalon : **Voir 12 tâches** ouvre la liste, avec ses seules tâches. Pour voir ses tâches ouvertes en colonnes, faites un [tableau](../kanban-and-boards/) qui ne garde que ce jalon.

Quand vous l’avez atteint, activez **Terminée** sur sa page. **Cela ne change pas ses tâches** : celles qui sont encore ouvertes le restent. Il quitte ensuite la liste des choix, où **Afficher les jalons terminés** le fait revenir.

## Un exemple

L’équipe « Portes ouvertes » pose trois jalons : « Salle réservée », le 1er mars, « Programme publié », le 15 mai, et « Ouverture des portes », le 14 juin. Zoé met « Écrire le programme », « Vérifier les horaires » et « Imprimer les affiches » dans le deuxième. Le 10 mai, elle l’ouvre et clique sur **Voir 3 tâches**. Il en reste deux, à cinq jours de la date : elle appelle Karim.

## Essayez vous-même

Dans votre projet « Test », dont vous êtes administrateur :

1. Activez **Jalons** dans **Modifier le projet**, et enregistrez.
2. Créez le jalon « Thé servi », pour demain.
3. Ouvrez la tâche « Préparer le thé », et choisissez ce jalon.
4. Ouvrez le jalon, et cliquez sur **Voir 1 tâche**.

Vous voyez votre tâche seule. Supprimez le jalon si vous voulez : la tâche reste.

## Aller plus loin

- **Les noms** : jusqu’à 128 caractères, chacun une seule fois dans le projet.
- **L’ordre** : les jalons ouverts d’abord, puis par date.
- **Le nombre de tâches** les compte toutes, terminées et archivées comprises.
- **En choisissant** le jalon d’une tâche, un administrateur peut le créer sur place, avec **Créer un jalon**.
- **Désactiver les jalons** les cache, et ne supprime rien. Réactivez-les : tout revient.
- **En supprimer un** garde ses tâches, sans jalon. Les tableaux qui filtraient dessus cessent de le faire.
- **Une tâche qui devient une sous-tâche** quitte son jalon, et suit celui de sa nouvelle tâche.

## Ça ne marche pas

| Vous voyez                               | Pourquoi, et que faire                                                         |
| ---------------------------------------- | ------------------------------------------------------------------------------ |
| Pas de champ **Jalon**, pas de carte     | Les jalons sont désactivés dans ce projet. Un administrateur peut les activer. |
| Pas de bouton **Nouveau jalon**          | Seuls les administrateurs du projet en créent.                                 |
| Pas de champ sur une sous-tâche          | Elle suit sa tâche : changez le jalon là.                                      |
| « Un jalon portant ce nom existe déjà. » | Regardez aussi les jalons terminés : c’est peut-être l’un d’eux.               |

## Et ensuite ?

- [Travailler par sprints](../sprints/)
- [Faire un tableau pour un jalon](../kanban-and-boards/)
