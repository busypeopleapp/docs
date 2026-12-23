---
title: Trouver des tâches, et en modifier plusieurs à la fois
description: Trier et filtrer la liste des tâches d’un projet, choisir ses colonnes, et modifier beaucoup de tâches d’un coup.
sidebar: { order: 4 }
translationOf: 'ccef143eb26b'
---

Un projet a vite des dizaines de tâches. N’affichez que celles qu’il vous faut, comme les vôtres pour cette semaine, et modifiez-les ensemble.

## Qu’est-ce qu’un filtre ?

Un filtre **cache ce que vous ne cherchez pas**. Il ne supprime rien et ne change rien pour les autres : c’est votre vue de la liste. Retirez-le, et tout revient.

Au départ, la liste cache déjà deux sortes de tâches : les tâches **terminées** (et les fermées) et les tâches **archivées**.

## Filtrer la liste

Ouvrez le projet, puis son onglet **Tâches**.

**Dans l’en-tête des colonnes**, un bouton de filtre ouvre les choix :

| Colonne       | Vous pouvez garder…                                                                       |
| ------------- | ----------------------------------------------------------------------------------------- |
| **Nom**       | les tâches dont le nom contient un mot, ou celle qui a un numéro, comme `#123`            |
| **Assigné à** | celles de certaines personnes, seulement celles confiées à quelqu’un, ou à personne       |
| **Statut**    | celles qui ont certains statuts, un statut quel qu’il soit, ou aucun                      |
| **Échéance**  | celles de cette semaine, de ce mois-ci ou d’avant une date, celles avec une date, ou sans |

**Au-dessus de la liste** :

- **Afficher les sous-tâches** déplie toutes les tâches ;
- **Terminées** et **Archivées** : **Masquées**, **Affichées** avec les autres, ou **Seulement elles** ;
- **Sous-tâches** : toutes les tâches, seulement celles avec des sous-tâches, ou sans ;
- **Jalons** et **Sprints**, si le projet les utilise ;
- le **filtre d’étiquettes**, si le projet a des [étiquettes](../labels/).

Chaque filtre s’affiche au-dessus de la liste, avec une petite croix pour le retirer. Plusieurs filtres s’additionnent : une tâche doit tous les passer.

![La liste des tâches de « Portes ouvertes », filtrée pour ne garder que celles qui ont l’étiquette sujet::communication.](../../../../assets/screenshots/fr/projects/tasks-light.webp)
![La liste des tâches de « Portes ouvertes », filtrée pour ne garder que celles qui ont l’étiquette sujet::communication.](../../../../assets/screenshots/fr/projects/tasks-dark.webp)

### Sur un téléphone

Les tâches sont des cartes. Touchez **Filtres** : tout est là, avec **Trier par** et **Affichage**, pour choisir ce que montre chaque carte.

## Trier, et choisir les colonnes

- Cliquez sur le nom d’une colonne, comme **Nom** ou **Échéance**, pour trier selon elle. Cliquez encore pour l’ordre inverse.
- **Afficher ou masquer des colonnes**, à gauche de l’en-tête, choisit ce que vous voyez. **Création** est masquée au départ.
- Faites glisser une colonne par son en-tête pour la déplacer.

## Modifier plusieurs tâches à la fois

Il faut être membre du projet.

1. Cochez la case au début de chaque tâche. Celle de l’en-tête coche toutes les tâches affichées.
2. Dans **Pour 3 tâches sélectionnées :**, au-dessus de la liste, choisissez quoi changer :
    - **Assigné à** : les confier à quelqu’un ;
    - **Archivée** : **Archiver**, ou **Désarchiver** ;
    - **Terminée** : **Marquer comme terminée**, **Fermer**, ou **Rouvrir** ;
    - **Jalon** et **Sprint**, si le projet les utilise.
3. Le changement se fait aussitôt, sur toutes.

**Annuler** décoche tout et ne change rien. Sur un téléphone, les mêmes choix sont sous **Actions**, en bas de l’écran.

> [!WARNING]
> Aucune confirmation n’est demandée, sauf pour les tâches qui ont des sous-tâches ouvertes. Regardez le nombre de tâches sélectionnées avant de choisir.

## Un exemple

Karim tombe malade, et Zoé répartit son travail. Elle filtre **Assigné à** sur Karim, puis **Échéance** sur **Échéance cette semaine**. Il reste quatre tâches. Elle coche les deux premières et les confie à Alice, puis se donne les autres. Pour vérifier, elle filtre de nouveau sur Karim : il n’a plus rien pour cette semaine.

## Essayez vous-même

Ceci ne change rien :

1. Ouvrez un projet, onglet **Tâches**.
2. Mettez **Terminées** sur **Seulement elles** : voici tout ce qui a été fait.
3. Remettez **Masquées**, et filtrez **Assigné à** sur vous-même.
4. Cliquez sur l’en-tête **Échéance** pour trier par date.

Votre tâche la plus urgente est maintenant à un bout de la liste. Gardez l’adresse de la page dans les favoris de votre navigateur : elle ouvre exactement cette vue.

## Aller plus loin

- **Partager une vue** : les filtres et le tri sont dans l’adresse de la page. Envoyez-la à un collègue, et il voit la même liste. Pour une vue dont toute l’équipe se sert, faites un [tableau](../kanban-and-boards/).
- **Sous-tâches** : quand un filtre est actif, une tâche qui n’y répond pas reste, avec la mention « Ne correspond pas », si l’une de ses sous-tâches y répond. « 2 autres sous-tâches ne correspondent pas : les afficher » montre le reste.
- **Les semaines** vont du lundi au dimanche.
- **Au clavier** : sur une ligne, <kbd>→</kbd> déplie une tâche et <kbd>←</kbd> la replie. <kbd>Maj</kbd> <kbd>→</kbd> les déplie toutes.
- **Jalon et sprint** : les sous-tâches n’en ont pas en propre, elles sont donc ignorées : « (sous-tâches ignorées) ».
- **Sous-tâches encore ouvertes** : si vous terminez des tâches qui en ont, BusyPeople demande : « Seulement les tâches sélectionnées », ou tout.
- **Dans tous vos projets** : la liste montre un seul projet. Pour vos tâches de partout, voyez **Mes tâches** sur l’accueil. Pour chercher une tâche dans tout l’espace de travail, servez-vous de la [recherche](../../start/find-anything/).

## Ça ne marche pas

| Vous voyez                                                                                         | Pourquoi, et que faire                                                                         |
| -------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| « Aucune tâche ne correspond aux filtres actuels. »                                                | Retirez les filtres un par un, avec leur croix. Regardez aussi **Terminées** et **Archivées**. |
| Pas de cases à cocher, ni « Pour les tâches sélectionnées : »                                      | Vous n’êtes pas membre du projet, ou il est archivé.                                           |
| **Jalon** ou **Sprint** reste grisé                                                                | Vous n’avez coché que des sous-tâches. Cochez la tâche à laquelle elles appartiennent.         |
| « Échec de la mise à jour des tâches sélectionnées. Certaines n’ont peut-être pas été modifiées. » | Regardez la liste, qui montre leur état réel, puis recommencez avec celles qui restent.        |

## Et ensuite ?

- [Voir le travail sur un kanban, et garder vos filtres dans un tableau](../kanban-and-boards/)
- [Trier les tâches avec des étiquettes](../labels/)
