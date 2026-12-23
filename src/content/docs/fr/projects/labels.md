---
title: Trier les tâches avec des étiquettes
description: Ce que sont les étiquettes, comment en mettre sur les tâches, créer des catégories et des valeurs, et filtrer avec elles.
sidebar: { order: 7 }
translationOf: 'cdc21309a2e4'
---

Retrouvez en un clic tout ce qui est urgent, ou tout ce qui touche aux repas, où que ce soit dans le projet.

## Qu’est-ce qu’une étiquette ?

Une **étiquette** est une marque collée sur une tâche, comme les pastilles de couleur sur les dossiers d’un bureau. Dans BusyPeople, elle a deux parties, écrites `catégorie::valeur` :

- la **catégorie** est la question : quelle priorité ? quel sujet ?
- la **valeur** est la réponse : haute, ou repas.

`priorité::haute` se lit donc « la priorité est haute ». Les étiquettes restent ainsi en ordre : au lieu de trente marques en vrac, vous avez quelques questions, chacune avec ses réponses.

### Une étiquette, un statut ou un jalon ?

| Cela répond à…               | Prenez            | Exemple          |
| ---------------------------- | ----------------- | ---------------- |
| Où en est-elle ?             | un **statut**     | En cours         |
| Pour quoi, et pour quand ?   | un **jalon**      | Programme publié |
| Quel genre de tâche est-ce ? | une **étiquette** | `sujet::repas`   |

## Avant de commencer

- **Pour mettre une étiquette sur une tâche**, il faut être membre du projet.
- **Pour créer ou modifier les étiquettes**, il faut être administrateur du projet, ou de l’espace de travail.

Un nouveau projet n’a pas d’étiquette, sauf si son [groupe](../project-groups/) en apporte.

## Mettre une étiquette sur une tâche

1. Ouvrez la tâche.
2. Sur le côté, sous **Étiquettes**, choisissez une valeur à côté de sa catégorie, ou cherchez-la par son nom.
3. C’est enregistré aussitôt.

Une catégorie prend **une valeur** ou **plusieurs**, selon le choix de son administrateur. Avec une seule, choisir « basse » prend la place de « haute ».

## Créer les étiquettes

1. Ouvrez le projet, et cliquez sur **Étiquettes**, en haut.
2. Cliquez sur **Nouvelle catégorie**.
3. Tapez son **Nom**, la partie avant `::`, comme `priorité`.
4. Si vous voulez, ajoutez une **Description** et une **Couleur**.
5. Laissez **Plusieurs valeurs** désactivé si une tâche n’a qu’une réponse, comme pour une priorité. Activez-le si elle peut en avoir plusieurs, comme pour les sujets.
6. Cliquez sur **Créer**.
7. Dans la catégorie, cliquez sur **Ajouter une valeur**, tapez un nom comme `haute`, choisissez une couleur, et cliquez sur **Créer**. Recommencez pour chaque valeur.

Les noms n’ont pas d’espaces : BusyPeople les change en traits d’union. Écrivez `à-acheter`, et non « à acheter ».

Pour ranger les valeurs, faites-les glisser. Pour modifier ou supprimer une catégorie ou une valeur, servez-vous des boutons de sa ligne. Avant de supprimer, BusyPeople dit combien de tâches la perdront.

## Filtrer avec les étiquettes

**En cliquant.** Dans l’onglet **Tâches**, cliquez sur **Panneau des étiquettes**. Chaque valeur y figure avec son nombre de tâches : cliquez sur l’une d’elles pour ne garder que celles-là. **Non renseignée** garde les tâches sans valeur dans la catégorie. Un clic sur une étiquette de la liste fait la même chose.

**Avec des conditions.** Dans le filtre d’étiquettes au-dessus de la liste, cliquez sur **Ajouter un filtre**, puis choisissez une **Catégorie**, une **Condition** (« est », « est l’une de », « n’est aucune de », « est renseignée », « n’est pas renseignée ») et les **Valeurs**.

Un [tableau](../kanban-and-boards/) peut garder un filtre d’étiquettes pour de bon.

## Un exemple

Pour « Portes ouvertes », Alice crée deux catégories. `sujet` a les valeurs `repas`, `salles` et `communication`, et en accepte plusieurs : « Imprimer les menus » touche aux repas et à la communication. `priorité` a `haute` et `basse`, et n’en accepte qu’une. Le matin de la réunion, elle filtre sur `priorité::haute`. Il reste cinq tâches sur quarante : la réunion porte sur celles-là.

## Essayez vous-même

Dans votre projet « Test » :

1. Cliquez sur **Étiquettes**, puis créez la catégorie `humeur`, avec **Plusieurs valeurs** désactivé.
2. Ajoutez les valeurs `facile` et `ennuyeuse`.
3. Ouvrez une tâche et donnez-lui `ennuyeuse`. Changez d’avis : choisissez `facile`. La première a disparu.
4. Dans l’onglet **Tâches**, ouvrez le **Panneau des étiquettes** et cliquez sur `facile`.

Il ne reste que cette tâche. Pour revenir en arrière, supprimez la catégorie : la tâche reste, sans son étiquette.

## Aller plus loin

### Écrire un filtre

**Modifier en texte**, dans le filtre d’étiquettes, permet d’écrire ce que les clics ne savent pas faire :

| Vous écrivez                                        | Vous gardez les tâches…                   |
| --------------------------------------------------- | ----------------------------------------- |
| `priorité::haute`                                   | dont la priorité est haute                |
| `sujet::[repas, salles]`                            | sur les repas ou les salles               |
| `priorité::*`                                       | qui ont une priorité, quelle qu’elle soit |
| `priorité::!*`                                      | sans priorité                             |
| `sujet::![repas]`                                   | qui ont un sujet, mais pas les repas      |
| `priorité::haute and not sujet::repas`              | urgentes, sauf celles sur les repas       |
| `(priorité::haute or priorité::basse) and sujet::*` | avec des parenthèses, pour regrouper      |

`and` (et), `or` (ou) et `not` (non) s’écrivent en anglais dans toutes les langues de l’application. `not` est lu en premier, puis `and`, puis `or`. Un filtre fait jusqu’à 1 000 caractères et 50 termes.

### Les détails

- **Les noms** : de 1 à 16 lettres, chiffres, `-`, `_` ou `.`, en commençant par une lettre ou un chiffre. Les accents sont acceptés. Un nom de catégorie sert une seule fois dans le projet, et une valeur une seule fois dans sa catégorie.
- **Le nom court** : 5 caractères au plus, affiché là où il y a peu de place, comme sur une carte.
- **La priorité d’une catégorie** : de 0, la plus haute, à 5. Elle décide quelles étiquettes viennent en premier partout. Elle est de 3 par défaut, et ne dit rien des tâches elles-mêmes.
- **50 étiquettes** au plus sur une tâche.
- **Les sous-tâches** ont leurs propres étiquettes. Elles ne prennent pas celles de leur tâche.
- **Renommer** une catégorie ou une valeur la change sur chaque tâche, et dans les filtres des tableaux. La supprimer l’en retire.
- **Venues du groupe** : les catégories d’un [groupe de projets](../project-groups/) servent à tous ses projets, et se modifient dans le groupe.
- **Les pages ont aussi des étiquettes**, distinctes de celles des tâches.

## Ça ne marche pas

| Vous voyez                                                                                         | Pourquoi, et que faire                                                                           |
| -------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| Pas de bouton **Nouvelle catégorie**                                                               | Vous n’êtes pas administrateur du projet, ou il est archivé.                                     |
| « Cette catégorie est gérée par le groupe… »                                                       | Modifiez-la dans les étiquettes du groupe. Ses administrateurs peuvent le faire.                 |
| « Ce nom est déjà utilisé. »                                                                       | Une autre catégorie du projet, ou de son groupe, porte ce nom. Les majuscules ne comptent pas.   |
| « Des tâches ont plusieurs valeurs de cette catégorie : n’en laissez qu’une sur chacune d’abord. » | Vous désactivez **Plusieurs valeurs**. Cliquez sur **Voir ses tâches**, et corrigez-les d’abord. |
| « Le filtre s’arrête trop tôt. »                                                                   | Le texte se termine au milieu : il manque une valeur, ou une parenthèse.                         |

## Et ensuite ?

- [Filtrer la liste des tâches](../filter-tasks/)
- [Viser un jalon](../milestones/)
