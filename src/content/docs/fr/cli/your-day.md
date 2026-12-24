---
title: Votre journée avec bp
description: Ce qui vous attend, vos notifications, vos rappels, et comment tout retrouver.
sidebar: { order: 5 }
translationOf: 'b452799d641c'
---

Commencez par un seul mot :

```sh
bp home
```

![Un terminal avec la réponse de bp home : deux tâches en retard, une invitation à laquelle répondre, des rappels et des notifications, puis mes tâches et mes prochains événements.](../../../../assets/screenshots/fr/cli/home-light.webp)
![Un terminal avec la réponse de bp home : deux tâches en retard, une invitation à laquelle répondre, des rappels et des notifications, puis mes tâches et mes prochains événements.](../../../../assets/screenshots/fr/cli/home-dark.webp)

C’est l’[accueil](../../overview/home/) de l’application web, en bref : ce qui vous attend, vos premières tâches, vos événements des sept prochains jours.

| Aussi                | Montre                                                                      |
| -------------------- | --------------------------------------------------------------------------- |
| `bp home summary`    | Seulement combien de choses vous attendent                                  |
| `bp home pulse`      | Votre semaine en chiffres, et vos projets les plus actifs                   |
| `bp home team`       | Vos groupes, vos projets, et les personnes avec qui vous travaillez le plus |
| `bp home read-first` | Les pages choisies pour les nouveaux venus                                  |

## Les notifications

Une **notification** vous dit que quelque chose vous concerne : une mention, une tâche qu’on vous confie, une invitation. Voyez [Lire vos notifications](../../overview/inbox/).

```sh
bp notifications list --unread   # celles que vous n’avez pas lues
bp notifications watch           # les nouvelles, quand elles arrivent
bp notifications read --all      # tout marquer comme lu
```

`watch` reste ouvert jusqu’à ce que vous appuyiez sur Ctrl+C. Il ne marque rien comme lu.

**L’e-mail récapitulatif** de ce que vous n’avez pas lu se règle aussi :

```sh
bp notifications email set --digest daily --at 08:30   # chaque jour à 8 h 30
bp notifications email set --digest off                # jamais
```

## Les rappels

```sh
bp reminders add "demain 9:00" Appeler le fleuriste
bp reminders add "vendredi 14:00" Envoyer le programme --for karim@example.com
bp reminders list
```

Un jour sans heure rappelle à 9 h. Dans la liste, `d` marque un rappel comme fait, pour qu’il ne soit pas envoyé, et `o` le désactive. `bp reminders others` liste ceux que vous avez créés pour d’autres, et `bp reminders cancel` en retire un, avec son [identifiant](../first-steps/#nommer-les-choses). En savoir plus sur les [rappels](../../overview/reminders/).

## Tout retrouver

```sh
bp search affiche
```

Il cherche à la fois dans les tâches, les pages et les messages. Le début d’un mot suffit, et ni les accents ni les majuscules ne comptent. Dans un terminal, les résultats changent pendant que vous tapez ; Entrée en ouvre un.

| Vous voulez                               | Tapez                                                 |
| ----------------------------------------- | ----------------------------------------------------- |
| Chercher seulement dans les tâches        | `bp search affiche --in tasks`                        |
| Laisser de côté ce qui est terminé        | `bp search affiche --open`                            |
| Chercher dans les messages d’une personne | `bp messages search affiche --from karim@example.com` |

Les messages directs, les groupes et les canaux privés n’y sont jamais : ils sont [chiffrés](../../chats/encryption/).

## Continuer dans l’application web

```sh
bp open 12                   # une tâche
bp open portes-ouvertes      # un projet
bp open @karim@example.com   # votre discussion directe avec Karim
bp open                      # l’espace de travail
```

Avec `--no-browser`, `bp` affiche l’adresse, prête à être collée dans un message.

## Essayez vous-même

1. Tapez `bp reminders add "dans 2h" Faire une pause`.
2. Tapez `bp home summary`, puis `bp reminders list`. Votre rappel est dans la liste, **à venir**.
3. Choisissez-le, et appuyez sur `o`. Il est désactivé : il ne sera pas envoyé. Appuyez sur `q` pour sortir.

## Et ensuite ?

- [Les tâches et les projets](../projects-and-tasks/)
- [L’agenda](../calendar/)
- Référence : [`bp home`](../reference/home/), [`bp notifications`](../reference/notifications/), [`bp reminders`](../reference/reminders/), [`bp search`](../reference/search/), [`bp open`](../reference/open/)
