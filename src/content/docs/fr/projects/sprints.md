---
title: Travailler par sprints
description: Ce qu’est un sprint, comment activer les sprints, y prévoir des tâches, suivre celui en cours et le clôturer.
sidebar: { order: 9 }
translationOf: 'dbbf2528646e'
---

Avancez par petites étapes : choisissez un peu de travail, faites-le, regardez le résultat, recommencez.

## Qu’est-ce qu’un sprint ?

Un **sprint** est une **courte période de durée fixe**, souvent deux semaines, pour laquelle une équipe choisit ce qu’elle va faire. C’est comme prévoir les repas de la semaine plutôt que ceux de l’année : vous choisissez avec ce que vous savez aujourd’hui, et vous ajustez la semaine suivante.

À la fin, le sprint est **clôturé**. Ce qui est fait y reste ; ce qui ne l’est pas passe au suivant. Puis on choisit de nouveau.

**Avez-vous besoin de sprints ?** Pas pour utiliser les projets. Ils aident une équipe qui a plus à faire que de temps, et qui veut en parler à intervalles réguliers. Pour un seul événement à une date donnée, les [jalons](../milestones/) suffisent souvent.

## Avant de commencer

- **Pour activer les sprints, et en clôturer un**, il faut être administrateur du projet, ou de l’espace de travail.
- **Pour prévoir une tâche dans un sprint**, être membre du projet suffit.

## Activer les sprints

1. Ouvrez le projet, et cliquez sur **Modifier le projet**.
2. Sous **Propriétés**, activez **Sprints**.
3. Choisissez le **Jour de début des sprints** : le jour de la semaine où chacun commence.
4. Choisissez la **Durée des sprints**, en jours. 14, c’est deux semaines.
5. Sous **Premier sprint**, choisissez la date où commence le sprint 1. Elle doit tomber sur le jour choisi plus haut.
6. Cliquez sur **Enregistrer**.

Vous ne créez pas les sprints un par un : ils sont numérotés, et se suivent. La carte **Sprint en cours** apparaît dans l’onglet **Vue d’ensemble**.

## Prévoir des tâches dans un sprint

- **Quand vous créez une tâche**, elle va dans le sprint **suivant**, pour ne pas déranger celui en cours. Vous pouvez le changer dans le champ **Sprint**.
- **Sur la page d’une tâche**, changez **Sprint**, sur le côté. **Choisir une date…** trouve le sprint d’un jour plus lointain.
- **Pour plusieurs tâches**, cochez-les dans la [liste](../filter-tasks/), puis choisissez le **Sprint**.

Une tâche sans sprint est une idée pour plus tard. Dans la liste, **Uniquement les tâches sans sprint** montre celles où choisir.

## Suivre le sprint en cours

Dans **Vue d’ensemble**, la carte **Sprint en cours** montre deux barres : le temps passé (« Jour 6 sur 14 ») et les tâches faites (« 5 tâches terminées sur 12 »). Si la première est bien en avance sur la seconde, il y a trop de choses dans le sprint : parlez-en ensemble.

![La carte Sprint en cours : Sprint 3, jour 10 sur 14, 3 tâches terminées sur 9.](../../../../assets/screenshots/fr/projects/sprint-light.webp)
![La carte Sprint en cours : Sprint 3, jour 10 sur 14, 3 tâches terminées sur 9.](../../../../assets/screenshots/fr/projects/sprint-dark.webp)

**Voir les tâches de ce sprint** ouvre la liste. Pour le kanban, faites un [tableau](../kanban-and-boards/) avec **Sprint en cours** : il suivra d’un sprint au suivant.

## Clôturer le sprint

**Un sprint ne se clôture pas tout seul**, même une fois son dernier jour passé. La carte dit alors « Ce sprint est terminé. Clôturez-le pour passer au suivant. »

1. Dans **Vue d’ensemble**, sur la carte **Sprint en cours**, cliquez sur **Clôturer le sprint**.
2. Lisez ce qui va se passer, puis confirmez.

Les tâches ouvertes passent au sprint suivant, qui devient le sprint en cours. Les tâches terminées et archivées restent dans le sprint clôturé. On ne peut pas le rouvrir.

## Un exemple

L’équipe « Portes ouvertes » travaille par sprints de 14 jours, à partir du lundi. Pour le sprint 3, elle choisit douze tâches. Le dernier vendredi, neuf sont faites. Le lundi, Alice clique sur **Clôturer le sprint** : les trois autres passent au sprint 4. L’équipe les regarde. L’une n’est plus utile, et on la ferme. Deux restent. Elle en ajoute huit, soit dix en tout : douze, c’était trop.

## Essayez vous-même

Dans votre projet « Test » :

1. Activez **Sprints** : jour de début lundi, durée 7, premier sprint au lundi de cette semaine.
2. Créez deux tâches, « Lire » et « Écrire », et choisissez le sprint 1 pour les deux.
3. Terminez « Lire ».
4. Dans **Vue d’ensemble**, regardez la carte, puis cliquez sur **Clôturer le sprint** et confirmez.

La carte montre maintenant le sprint 2, avec « Écrire » dedans. « Lire » est restée dans le sprint 1. Vous pouvez ensuite désactiver **Sprints**.

## Aller plus loin

- **La durée** : de 1 à 365 jours.
- **Changer la durée ou le premier sprint** recalcule les dates de tous les sprints, passés compris. Les tâches gardent leur numéro de sprint. BusyPeople vous prévient : « Les dates des sprints vont changer ».
- **Clôturer en avance ou en retard** ne déplace pas les dates : elles viennent des réglages.
- **Un sprint clôturé** ne peut plus recevoir de tâches.
- **Les sous-tâches** suivent le sprint de leur tâche.
- **Les tâches fermées** comptent comme faites. Elles restent donc dans le sprint quand il est clôturé.
- **Désactiver les sprints** les cache, et ne supprime rien.

## Ça ne marche pas

| Vous voyez                                                           | Pourquoi, et que faire                                                                  |
| -------------------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| Pas de bouton **Clôturer le sprint**                                 | Seuls les administrateurs du projet clôturent un sprint.                                |
| « Le premier sprint doit commencer un lundi. »                       | La date ne tombe pas sur le **Jour de début des sprints**. Changez l’un ou l’autre.     |
| « Le sprint a déjà été clôturé, ou les sprints ont été désactivés. » | Un autre administrateur a été plus rapide. Regardez la carte : le sprint suivant y est. |
| Ma nouvelle tâche n’est pas dans le sprint en cours                  | Les nouvelles tâches vont dans le suivant. Changez son **Sprint**.                      |
| Pas de champ sprint sur une sous-tâche                               | Elle suit sa tâche : changez le sprint là.                                              |

## Et ensuite ?

- [Faire un tableau pour le sprint en cours](../kanban-and-boards/)
- [Viser un jalon](../milestones/)
