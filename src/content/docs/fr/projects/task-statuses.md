---
title: Choisir les étapes du travail
description: Ce qu’est le statut d’une tâche, comment ajouter les vôtres, et comment décider quelle étape peut en suivre une autre.
sidebar: { order: 6 }
translationOf: 'c004fa13159d'
---

Faites correspondre les colonnes du kanban à la façon dont votre équipe travaille vraiment.

## Qu’est-ce qu’un statut ?

Un **statut** est une étape entre le début et la fin d’une tâche. Une lettre est écrite, puis relue, puis envoyée : trois étapes. Sur le [kanban](../kanban-and-boards/), chaque statut est une colonne.

Deux sont toujours là, et ne se modifient pas : **À faire**, au début, et **Terminée**, à la fin. Un nouveau projet en a aussi deux entre eux, « En cours » puis « Fait », nommés dans la langue de la personne qui le crée. Vous pouvez les renommer, les supprimer et en ajouter d’autres.

Un statut peut aussi **terminer les tâches** que vous y déplacez. C’est le cas de « Fait » dans un nouveau projet : voyez [Laisser un statut terminer la tâche](#laisser-un-statut-terminer-la-tâche).

Vous décidez aussi **quelle étape peut en suivre une autre**. Par exemple, que rien n’est envoyé avant d’avoir été relu.

```mermaid
flowchart LR
    T([À faire]) --> W[Rédaction]
    W --> C[À vérifier]
    C -->|à corriger| W
    C --> S[Prêt à envoyer]
    S --> E([Terminée])
```

> [!TIP]
> Commencez avec peu. « En cours » et « À vérifier » suffisent à la plupart des équipes. Une colonne vide depuis un mois ne sert à rien.

## Avant de commencer

Il faut être **administrateur du projet**, ou administrateur de l’espace de travail. Si le projet utilise les statuts de son [groupe](../project-groups/), ils se modifient dans le groupe, par les administrateurs du groupe.

Ouvrez le projet, cliquez sur **Modifier le projet**, et descendez jusqu’à **Statuts des tâches**.

Il y a deux façons de les modifier, pour le même résultat. Sur un grand écran avec une souris, vous voyez un dessin, la **Vue en graphe**. Désactivez cette option pour avoir une liste à la place : c’est aussi ce que vous voyez sur un téléphone.

## Ajouter un statut, avec la liste

1. Désactivez **Vue en graphe**, si elle est là.
2. Sous la liste, tapez un nom dans **Nom du nouveau statut**, et choisissez une couleur.
3. Dites d’où une tâche peut venir :
    - **Depuis À faire** : une tâche peut y aller directement depuis **À faire** ;
    - **Accessible depuis** : cliquez sur les statuts qui peuvent venir avant lui.
4. Cliquez sur **Ajouter un statut**.

Un statut doit avoir au moins une entrée. Sinon, BusyPeople le dit : « Ce statut serait inaccessible. »

Pour modifier un statut, changez sa ligne, puis cliquez sur **Enregistrer**. Chaque ligne s’enregistre à part.

## Avec le dessin

Le dessin va d’**À faire**, à gauche, à **Archivé/Fermé**, à droite. Ces deux-là sont toujours là.

![Le dessin des statuts : À faire, En cours, À vérifier, Prêt, puis Archivé/Fermé, reliés par des flèches.](../../../../assets/screenshots/fr/projects/statuses-light.webp)
![Le dessin des statuts : À faire, En cours, À vérifier, Prêt, puis Archivé/Fermé, reliés par des flèches.](../../../../assets/screenshots/fr/projects/statuses-dark.webp)

- Faites glisser **Glissez pour ajouter un statut** dans le dessin, pour en ajouter un.
- Cliquez sur un statut pour changer son **Nom** et sa **Couleur**, pour activer **Termine la tâche**, ou pour le supprimer.
- Tirez un trait du bord d’un statut jusqu’à un autre : la flèche veut dire « peut être suivi de ».
- Cliquez sur une flèche, puis appuyez sur <kbd>Suppr</kbd>, pour la retirer.
- **Disposition automatique** range le dessin.

Cliquez ensuite sur **Enregistrer**, en haut : rien n’est enregistré avant.

## Laisser un statut terminer la tâche

Votre dernière étape veut dire que le travail est fini ? Alors personne ne devrait avoir à cliquer aussi sur **Terminer**. Sur la ligne du statut, ou dans le dessin, activez **Termine la tâche**, et cliquez sur **Enregistrer**.

- **Une tâche qui y arrive** est terminée.
- **Une tâche qui en part** pour une autre étape est rouverte.
- **Les tâches qui y sont déjà** restent comme elles sont. BusyPeople vous dit combien sont encore ouvertes.

Une coche à côté du nom d’un statut dit qu’il termine les tâches. Plusieurs statuts peuvent le faire.

## Supprimer un statut

Cliquez sur la corbeille de sa ligne. BusyPeople compte les tâches qui l’utilisent. S’il y en a, ou si un autre statut vient après lui, il ne peut pas être supprimé : déplacez d’abord ces tâches vers un autre statut, et modifiez les autres statuts.

## Un exemple

Pour « Portes ouvertes », Alice veut que chaque texte soit lu par quelqu’un d’autre avant d’être publié. Elle renomme « Fait » en « À vérifier » et désactive son option **Termine la tâche**, puisqu’un texte à vérifier n’est pas fini. Puis elle ajoute « Prêt », accessible seulement depuis « À vérifier ». Une carte « En cours » ne peut plus sauter à « Prêt » : elle passe par « À vérifier ». Et comme Zoé peut trouver une erreur, Alice rend aussi « En cours » accessible depuis « À vérifier ».

## Essayez vous-même

Dans votre projet « Test » :

1. Ouvrez **Modifier le projet**, et allez à **Statuts des tâches**.
2. Ajoutez « En attente de réponse », accessible depuis « En cours ».
3. Ouvrez l’onglet **Kanban** : il y a une nouvelle colonne.
4. Faites glisser une carte d’**À faire** vers elle : la colonne s’estompe, puisque vous ne l’avez pas permis. Passez par « En cours » : cette fois, cela marche.

Pour revenir en arrière, sortez la carte, puis supprimez le statut.

## Aller plus loin

- **À faire et Terminée sont toujours possibles**, quelles que soient les flèches : depuis n’importe quelle étape, une tâche peut revenir à **À faire**, être terminée ou être fermée.
- **Dans un projet plus ancien,** « Fait » ou « Done » peut ne pas terminer les tâches : cette option est venue après, et elle est désactivée pour les statuts qui existaient déjà. Activez-la si vous le souhaitez.
- **Les sous-tâches** : un statut termine la tâche seule. Si certaines de ses sous-tâches sont encore ouvertes, BusyPeople demande quoi en faire.
- **Terminer sans déplacer** marche toujours : cliquez sur **Terminer** depuis n’importe quelle étape, et la tâche garde son statut.
- **Les noms** : jusqu’à 64 caractères, chacun une seule fois dans le projet. Vos statuts gardent le nom que vous avez tapé, quelle que soit la langue de la personne qui les lit.
- **Les flèches guident l’application.** Elles décident de ce que proposent le kanban et la liste **Statut**. Une intégration ou une application d’IA peut quand même mettre une tâche dans n’importe quel statut.
- **Les colonnes** suivent les étapes, à partir d’**À faire**. Pour un autre ordre, faites un [tableau](../kanban-and-boards/).
- **Dans un groupe de projets** : l’option **Utiliser les statuts du groupe** choisit entre ceux du groupe et ceux du projet. Il faut administrer à la fois le projet et le groupe, ou l’espace de travail. BusyPeople montre ce qui va changer avant que vous confirmiez : prendre les statuts du groupe renvoie à **À faire** les tâches ouvertes qui avaient un statut ; prendre les siens en garde une copie, et ne change aucune tâche.

## Ça ne marche pas

| Vous voyez                                                             | Pourquoi, et que faire                                                                                                 |
| ---------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| Pas de bouton **Modifier le projet**                                   | Vous n’êtes pas administrateur du projet.                                                                              |
| « Ce statut serait inaccessible. »                                     | Activez **Depuis À faire**, ou choisissez un statut qui vient avant.                                                   |
| « Ce statut est encore utilisé… »                                      | Déplacez ses tâches vers un autre statut, les archivées aussi, et retirez-le de **Accessible depuis** chez les autres. |
| Vous pouvez lire les statuts, mais pas les modifier                    | Ils viennent du groupe de projets. La note au-dessus y mène.                                                           |
| « Le graphe des statuts contient des modifications non enregistrées. » | Choisissez **Rester sur la page**, puis cliquez sur **Enregistrer**.                                                   |

## Et ensuite ?

- [Voir le travail sur un kanban](../kanban-and-boards/)
- [Partager des statuts entre projets](../project-groups/)
