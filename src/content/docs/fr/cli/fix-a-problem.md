---
title: Résoudre un problème avec bp
description: Ce que veulent dire les messages de bp, et que faire.
sidebar: { order: 17 }
translationOf: '9c7a6edcaac9'
---

Commencez par ceci, quel que soit le problème :

```sh
bp doctor
```

Il vérifie votre installation, et dit à côté de chaque ligne comment corriger ce qui ne va pas.

## Installation

| Vous voyez                            | Pourquoi, et que faire                                                                                                                      |
| ------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| **command not found: bp**             | Le terminal ne sait pas où est `bp`. Ouvrez un nouveau terminal. Si cela ne suffit pas, voyez [Installer bp](../install/#ça-ne-marche-pas). |
| Tab ne propose rien                   | La complétion n’est pas chargée, ou vous n’êtes pas connecté. Voyez la [complétion](../install/#laisser-tab-finir-vos-commandes).           |
| Tab ne propose pas une nouvelle tâche | `bp` retient les listes pendant une minute. Attendez un peu, ou tapez le numéro.                                                            |

## Connexion

| Vous voyez                                                      | Pourquoi, et que faire                                                                                         |
| --------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| **non connecté : lancez bp auth workspace…**                    | [Connectez-vous](../sign-in/).                                                                                 |
| **la session de … est terminée**                                | Trop de temps sans utilisation, ou quelqu’un y a mis fin ailleurs. Reconnectez-vous.                           |
| **Le code est faux ou a expiré**                                | Retapez ses trois groupes, ou rouvrez le lien pour en avoir un autre.                                          |
| **aucun espace de travail … : voir bp auth list**               | Vous ne vous y êtes jamais connecté sur cet ordinateur. `bp auth list` montre ceux que `bp` connaît.           |
| **… n’est pas une adresse BusyPeople**                          | Il y a un site à cette adresse, mais pas BusyPeople. Vérifiez-la dans la barre d’adresse de l’application web. |
| **impossible de joindre …**                                     | Pas de réseau, un VPN manque, ou l’adresse a une faute de frappe.                                              |
| **BP_TOKEN a aussi besoin de l’adresse de l’espace de travail** | Dans un script, définissez aussi `BP_WORKSPACE`.                                                               |

## Commandes

| Vous voyez                                                   | Pourquoi, et que faire                                                                                                    |
| ------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------- |
| **bp n’a pas de commande … : vouliez-vous dire … ?**         | Le nom a une faute de frappe : `bp` propose le plus proche.                                                               |
| **bp tasks comments n’a pas de commande 17…**                | Cette commande en contient d’autres : dites laquelle, comme `bp tasks comments list 17`.                                  |
| **flag provided but not defined: …**                         | Cette option n’existe pas ici. Ajoutez `--help` pour voir celles qui existent.                                            |
| **arguments attendus : …**                                   | Il manque quelque chose, ou un texte de plusieurs mots n’est pas entre guillemets.                                        |
| **--due prend un jour, comme 2026-12-31…**                   | `bp` ne comprend pas cette date : voyez [Écrire une date](../first-steps/#écrire-une-date).                               |
| **pas de tâche #…**, **aucun projet …**, **pas de membre …** | Cela n’existe pas, vous ne pouvez pas le voir, ou c’est dans un autre espace de travail : vérifiez avec `bp auth status`. |
| Un nom est refusé car plusieurs choses le portent            | `bp` donne leurs identifiants : prenez-en un.                                                                             |
| **c’est irréversible : ajoutez --yes pour continuer**        | `bp` ne peut pas vous demander, dans un script par exemple. Ajoutez `--yes` si vous êtes sûr.                             |

## Écran

| Vous voyez                                                 | Pourquoi, et que faire                                                                                                                                 |
| ---------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Des couleurs difficiles à lire                             | `bp config set theme light`, ou `dark`. Sans aucune couleur : `--no-color`.                                                                            |
| Des images floues, ou seulement leur nom                   | Votre terminal ne sait pas les dessiner. `bp doctor` en nomme qui le savent. `--no-images` les enlève.                                                 |
| Des identifiants coupés au milieu                          | Ajoutez `-n` à la liste.                                                                                                                               |
| Une vue dont vous ne sortez pas                            | Appuyez sur `q`, ou Échap, ou Ctrl+C.                                                                                                                  |
| Un éditeur dont vous ne sortez pas                         | C’est sans doute vi : tapez `:wq` puis Entrée pour enregistrer, `:q!` pour abandonner. Choisissez-en un autre dans les [préférences](../preferences/). |
| **un message chiffré, que cette machine ne peut pas lire** | Voyez [Les discussions privées](../private-chats/).                                                                                                    |

## Est-ce un bug ?

1. Relancez la commande avec `--verbose` : elle montre ce que répond le serveur.
2. Cherchez le même problème [sur GitHub](https://github.com/busypeopleapp/cli/issues), ou décrivez-le là : la commande, le message, et ce que dit `bp version`.

> [!WARNING]
> Relisez ce que montre `--verbose` avant de le publier. Le jeton est masqué, mais pas les adresses, les noms ni les messages.

## Et ensuite ?

- [Trouver ce qui ne va pas](../../fix/find-the-problem/), dans l’application web
- [Toutes les commandes](../reference/)
