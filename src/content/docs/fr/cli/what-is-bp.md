---
title: Qu’est-ce que bp ?
description: BusyPeople depuis un terminal, ce que vous pouvez y faire, et si c’est fait pour vous.
sidebar: { order: 1 }
translationOf: '4937a81b0a98'
---

`bp`, c’est BusyPeople sans fenêtre ni bouton : vous tapez ce que vous voulez, et la réponse s’affiche en dessous.

> [!NOTE]
> `bp` est disponible pour macOS, Windows et Linux : [installez-le](../install/). Jusqu’à la version 1.0.0, ses commandes et leurs options peuvent encore changer d’une version à l’autre.

## Qu’est-ce qu’une ligne de commande ?

Un **terminal** est une fenêtre où l’on tape au lieu de cliquer. Il s’appelle Terminal sur macOS et Linux, et Terminal Windows ou PowerShell sur Windows. Une **commande** est la ligne que vous y tapez, suivie d’Entrée. C’est comme commander au comptoir au lieu de se servir dans les rayons : vous dites exactement ce que vous voulez, en quelques mots.

Par exemple, ceci montre vos tâches ouvertes :

```sh
bp tasks mine
```

```text
TÂCHE  NOM                    PROJET           ÉTAT      ÉCHÉANCE
#12    Prévoir le parking     portes-ouvertes  à faire   2026-12-21
#10    Commander les badges   portes-ouvertes  à faire   2026-12-23
#6     Choisir le traiteur    portes-ouvertes  En cours  2027-04-02
```

Les commandes sont en anglais. Les réponses et l’aide sont en français.

## Est-ce fait pour vous ?

| Vous voulez                                                             | Utilisez                                                                    |
| ----------------------------------------------------------------------- | --------------------------------------------------------------------------- |
| Découvrir BusyPeople, ou travailler avec des images et de longues pages | L’[application web](../../apps/web/)                                        |
| Rejoindre un appel                                                      | L’[application web](../../apps/web/) : `bp` montre les appels, rien de plus |
| Rester dans votre terminal pendant que vous travaillez                  | `bp`                                                                        |
| Faire la même chose pour vingt tâches                                   | `bp`                                                                        |
| Faire écrire un script ou un robot dans BusyPeople                      | `bp` : voyez [Utiliser bp dans des scripts](../scripts/)                    |
| Laisser un agent de code, comme Claude Code, travailler dans vos tâches | `bp` : voyez [Confier bp à un agent de code](../coding-agents/)             |

Les deux montrent le même espace de travail : une tâche créée avec `bp` apparaît aussitôt dans l’application web.

## Ce qu’il sait faire

- **Travailler :** [tâches et projets](../projects-and-tasks/), [pages et fichiers](../pages-and-files/), [discussions](../chats/), [agenda](../calendar/).
- **Suivre :** [votre journée, vos notifications, vos rappels et la recherche](../your-day/).
- **Gérer :** [votre compte](../your-account/), [un espace de travail](../manage-a-workspace/), [une instance](../administer-an-instance/).
- **Automatiser :** des [scripts](../scripts/), et n’importe quelle route de l’API du serveur.

Vous n’avez pas plus de droits que dans l’application web : ce que vous ne pouvez pas voir ou changer là-bas reste fermé ici aussi.

## Aller plus loin

- **Systèmes :** macOS, Windows et Linux, sur processeurs Intel ou AMD (amd64) et ARM (arm64).
- **Langues :** français et anglais. `bp` prend la langue de votre système.
- **Plusieurs espaces de travail**, de plusieurs instances, en même temps : voyez [Se connecter](../sign-in/#plusieurs-espaces-de-travail).
- **Open source :** son code est [sur GitHub](https://github.com/busypeopleapp/cli), sous licence MIT.
- **Licences tierces :** `bp licences` montre les paquets open source dont sont faits `bp` et le serveur de votre espace de travail. Tapez pour chercher, et appuyez sur Entrée pour lire la licence d’un paquet. `bp licences --cli` liste seulement ceux de `bp`, sans aucune connexion. Voyez [`bp licences`](../reference/licences/).

## Et ensuite ?

- [Installer bp](../install/)
- [Se connecter](../sign-in/)
- [Taper vos premières commandes](../first-steps/)
