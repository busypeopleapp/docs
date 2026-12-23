---
title: Voir le travail sur un kanban
description: Ce qu’est un kanban, comment déplacer des cartes, et comment faire votre propre tableau avec ses colonnes et ses filtres.
sidebar: { order: 5 }
translationOf: '52627a20d5cd'
---

Voyez d’un coup d’œil ce qui attend, ce qui est en cours et ce qui est fait.

## Qu’est-ce qu’un kanban ?

Imaginez un mur avec trois colonnes, « À faire », « En cours » et « Fait », et une note collée pour chaque tâche. Quand vous en commencez une, vous déplacez sa note vers la droite. Quiconque passe devant sait comment le travail avance. C’est un **kanban**, un mot japonais qui veut dire « panneau ».

Dans BusyPeople, chaque projet en a un :

- une **colonne** est un [statut](../task-statuses/), une étape du travail ;
- une **carte** est une tâche ;
- l’**ordre** des cartes dans une colonne est celui que votre équipe a choisi : le plus souvent, le plus important en haut.

```mermaid
flowchart LR
    T["À faire<br/>Appeler le traiteur<br/>Écrire le programme"] --> P["En cours<br/>Imprimer les affiches"] --> D["Terminée<br/>Réserver la salle"]
```

Le kanban et la [liste](../filter-tasks/) montrent **les mêmes tâches**. Changez l’un, l’autre suit. Prenez le kanban pour voir le travail avancer, la liste pour chercher quelque chose ou modifier beaucoup de tâches.

## Avant de commencer

Tout membre de l’espace de travail peut regarder les tableaux d’un projet qui n’est pas privé. Pour déplacer des cartes ou faire un tableau, il faut être **membre du projet**.

## Déplacer une carte

1. Ouvrez le projet, puis son onglet **Kanban**.
2. Appuyez sur une carte et faites-la glisser vers une autre colonne. Les colonnes où elle peut aller s’allument ; les autres s’estompent.
3. Lâchez-la où vous voulez dans la colonne. Le statut de la tâche a changé, pour tout le monde.

Lâcher une carte dans **Terminée** termine la tâche. L’en sortir la rouvre. Une colonne avec une coche à côté de son nom fait de même : son statut [termine les tâches](../task-statuses/#laisser-un-statut-terminer-la-tâche).

![Le kanban du projet « Portes ouvertes » : les colonnes À faire, En cours, À vérifier et Prêt, avec une carte par tâche.](../../../../assets/screenshots/fr/projects/kanban-light.webp)
![Le kanban du projet « Portes ouvertes » : les colonnes À faire, En cours, À vérifier et Prêt, avec une carte par tâche.](../../../../assets/screenshots/fr/projects/kanban-dark.webp)

**Sur un téléphone ou une tablette**, le glisser-déposer est désactivé, car un balayage fait défiler le tableau. Touchez la carte, et changez son **Statut**.

## Lire une carte, et l’ouvrir

Une carte montre le nom de la tâche, ses premières étiquettes, son jalon et son sprint, son numéro, son échéance (en rouge quand elle est en retard), son avancement si elle a des sous-tâches, et la photo de la personne à qui elle est assignée.

- **Cliquez sur la carte** : un panneau s’ouvre sur le côté, où vous pouvez tout changer sans quitter le tableau.
- **Cliquez sur son numéro** : la page complète de la tâche s’ouvre, avec son historique.
- **Cliquez sur son avancement**, comme `2/5` : les sous-tâches apparaissent, à cocher ou à compléter.

## Faire votre propre tableau

Qu’est-ce qu’un **tableau** ? Le même kanban, vu avec vos propres lunettes : vous choisissez ses colonnes et les tâches qu’il montre. Le premier, **Général**, montre tout. Vous pouvez en faire un avec seulement vos tâches, ou seulement le sprint en cours.

1. À côté de l’onglet **Kanban**, cliquez sur la flèche, **Choisir un tableau**.
2. Cliquez sur **Ajouter un tableau**.
3. Donnez-lui un **Nom**.
4. Choisissez ce qu’il montre. Chaque choix est facultatif :
    - **Colonnes** : cochez les statuts que vous voulez, et faites-les glisser dans l’ordre. Aucun coché les montre tous ;
    - **Responsables** : seulement les tâches de ces personnes ;
    - **Jalons**, **Étiquettes**, **Sprints**, si le projet les utilise ;
    - **Colonne À faire**, activée au départ ;
    - **Colonne Terminées**, désactivée au départ ;
    - **Inclure les archivées**.
5. Cliquez sur **Créer le tableau**. Il s’ouvre sous l’onglet **Kanban**.

Vous êtes la seule personne à l’avoir dans sa liste. Un administrateur du projet peut activer **Partagé** : tous les membres du projet l’ont alors.

> [!NOTE]
> Un tableau est une vue. Le supprimer ne supprime aucune tâche. Et l’ordre des cartes est le même sur tous les tableaux : si vous montez une carte sur le vôtre, elle monte sur celui de tous.

## Un exemple

L’équipe « Portes ouvertes » se retrouve chaque lundi devant le kanban général. Elle le lit de droite à gauche : ce qui est fait, ce qui est en cours, ce qui vient ensuite. Alice remarque cinq cartes « En cours » pour le seul Karim, et lui en prend deux.

Zoé s’est fait un tableau, « Zoé, ce sprint », avec son nom dans **Responsables** et le sprint en cours dans **Sprints**. Quand le sprint est clôturé, le tableau passe tout seul au suivant.

## Essayez vous-même

1. Dans un projet dont vous êtes membre, ouvrez l’onglet **Kanban**.
2. Cliquez sur **Choisir un tableau**, puis sur **Ajouter un tableau**. Nommez-le « Mes tâches ».
3. Sous **Responsables**, choisissez-vous. Activez **Colonne Terminées**.
4. Cliquez sur **Créer le tableau**.

Vous ne voyez que vos cartes. Personne d’autre n’a ce tableau dans sa liste. Pour le supprimer : **Modifier le tableau**, puis **Supprimer le tableau**.

## Aller plus loin

- **Qui peut modifier un tableau** : son propriétaire, c’est-à-dire la personne qui l’a fait. Les administrateurs du projet peuvent le partager ou cesser de le partager. Ils ne peuvent le modifier ou le supprimer que s’il n’a plus de propriétaire.
- **« Pour vous seul » ne veut pas dire « secret »** : les membres du projet peuvent ouvrir votre tableau si vous leur envoyez son adresse.
- **Le sprint en cours, ou un sprint donné** : le choix **Sprint en cours** suit le projet d’un sprint au suivant. **Sprints précis** ne bouge pas.
- **Les sous-tâches** n’ont pas de carte à elles : elles sont dans celle de leur tâche. **Les tâches fermées** n’apparaissent jamais sur un tableau.
- **Une tâche terminée n’apparaît qu’une fois** : dans la colonne avec une coche où elle se trouve, s’il y en a une, en gris avec une coche. Sinon, dans **Terminée**.
- **Longues colonnes** : 20 cartes au départ, puis **Afficher plus**.
- **Ouvrir la page directement** : <kbd>⌘</kbd> clic ou <kbd>Ctrl</kbd> clic sur une carte ouvre la page de la tâche.
- **Un petit signe de dossier** sur une colonne veut dire que son statut vient du [groupe de projets](../project-groups/).
- **Le panneau de côté** peut s’élargir : faites glisser son bord gauche.

## Ça ne marche pas

| Vous voyez                                                   | Pourquoi, et que faire                                                                                                                                    |
| ------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Une colonne s’estompe quand vous passez une carte dessus     | Le projet ne permet pas cette étape depuis ici. Passez par une autre colonne, ou demandez à un administrateur de [changer les étapes](../task-statuses/). |
| « Le glisser-déposer est désactivé sur les écrans tactiles » | Touchez la carte, et changez son **Statut**.                                                                                                              |
| La carte revient d’où elle vient                             | Rien n’a été enregistré : vous avez fermé la question sur ses sous-tâches, ou la connexion a échoué. Réessayez.                                           |
| Une tâche n’est pas sur le tableau                           | Un filtre du tableau l’écarte, elle est archivée ou fermée, ou sa colonne n’est pas affichée. Regardez **Général**.                                       |
| Pas d’option **Partagé**                                     | Seuls les administrateurs du projet partagent un tableau. Demandez à l’un d’eux.                                                                          |

## Et ensuite ?

- [Choisir les étapes du travail](../task-statuses/)
- [Travailler par sprints](../sprints/)
