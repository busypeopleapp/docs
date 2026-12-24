---
title: Les discussions avec bp
description: Discuter en plein écran dans le terminal, envoyer un message ou un fichier en une ligne, et créer des sondages.
sidebar: { order: 8 }
translationOf: '3448b7a996a9'
---

Pour `bp`, une discussion est un « chat » : c’est le mot de ses commandes.

## Discuter en plein écran

```sh
bp chat                            # vos discussions
bp chat "Journée portes ouvertes"  # l’une d’elles
```

![bp chat dans un terminal : les discussions à gauche, les messages du canal Journée portes ouvertes à droite avec un sondage, et la ligne pour écrire en bas.](../../../../assets/screenshots/fr/cli/chat-light.webp)
![bp chat dans un terminal : les discussions à gauche, les messages du canal Journée portes ouvertes à droite avec un sondage, et la ligne pour écrire en bas.](../../../../assets/screenshots/fr/cli/chat-dark.webp)

Vos discussions sont à gauche, les messages à droite, et les nouveaux arrivent tout seuls. Écrivez en bas, et appuyez sur Entrée pour envoyer.

| Où vous êtes         | Touche         | Effet                                           |
| -------------------- | -------------- | ----------------------------------------------- |
| En train d’écrire    | Entrée         | Envoie                                          |
|                      | Alt+Entrée     | Va à la ligne                                   |
|                      | `@` puis Tab   | Complète un nom                                 |
|                      | Tab            | Va aux discussions                              |
|                      | Ctrl+F, Ctrl+P | Envoie un fichier, crée un sondage              |
|                      | Échap          | Va aux messages                                 |
| Sur un message       | Entrée         | Ouvre son fil                                   |
|                      | `r`, `+`       | Répond, réagit                                  |
|                      | `e`, `d`       | Le modifie ou le supprime, quand il est de vous |
|                      | `p`, `v`       | L’épingle, vote à un sondage                    |
|                      | `i`            | Revient à l’écriture                            |
| Dans les discussions | Entrée, `/`    | En ouvre une, les filtre                        |
| Partout              | Alt+↑, Alt+↓   | Discussion précédente et suivante               |
|                      | Ctrl+C         | Quitte                                          |

## Envoyer un message

Une ligne suffit, sans rien ouvrir :

```sh
bp messages send "Journée portes ouvertes" "Les affiches sont prêtes @karim@example.com"
bp messages send "Journée portes ouvertes" "Le plan de la salle" --attach plan.pdf
bp messages send "Journée portes ouvertes" "Oui, mardi" --thread 14
```

- **Mentionner quelqu’un :** `@` et son e-mail, ou `@"Karim Benali"`. `@channel` prévient tous les membres de la discussion, et `@here` ceux qui sont en ligne.
- **Répondre dans un fil :** `--thread` et le numéro du message, que montre `bp messages list`.

## Lire

```sh
bp messages list "Journée portes ouvertes"                    # les derniers
bp messages list "Journée portes ouvertes" --since hier
bp messages list "Journée portes ouvertes" --follow           # et les nouveaux, jusqu’à Ctrl+C
bp messages search affiche
bp chats read "Journée portes ouvertes"                       # marquer comme lue
```

`bp messages list` ne marque rien comme lu. `bp chat` le fait, au fur et à mesure que vous voyez les messages.

## Canaux et groupes

| Vous voulez                               | Tapez                                                           |
| ----------------------------------------- | --------------------------------------------------------------- |
| Voir vos discussions                      | `bp chats list`, ou `--unread` pour celles qui ont du nouveau   |
| Trouver un canal à rejoindre              | `bp chats directory`, puis `bp chats join Idées`                |
| En quitter un                             | `bp chats leave Idées`                                          |
| En créer un (administrateurs de l’espace) | `bp chats create Bénévoles --visibility closed`                 |
| Ajouter quelqu’un                         | `bp chats members add Bénévoles zoe@example.com`                |
| En mettre un en sourdine                  | `bp chats prefs "Journée portes ouvertes" --mute "demain 9:00"` |
| N’être prévenu que des mentions           | `bp chats prefs "Journée portes ouvertes" --notify mentions`    |

Les discussions directes, les groupes et les canaux privés demandent une étape de plus, une fois : voyez [Les discussions privées](../private-chats/).

## Sondages

```sh
bp poll create "Journée portes ouvertes" "Quel jour pour la réunion ?" --option Lundi --option Mardi --closes vendredi
bp poll vote "Journée portes ouvertes" 38 Mardi
bp poll show "Journée portes ouvertes" 38
```

`38` est le numéro du message. Un sondage a de 2 à 20 options. Les discussions privées n’ont pas de sondage.

## Appels et présence

On rejoint un appel dans l’application web. `bp` les montre :

```sh
bp calls current "Journée portes ouvertes"  # qui est dans l’appel en ce moment
bp calls list "Journée portes ouvertes"     # les anciens
bp presence get                             # qui est en ligne
bp presence set dnd                         # ne pas déranger ; online pour revenir
```

## Essayez vous-même

1. Tapez `bp messages list general`. Ce sont les derniers messages du canal où tout le monde se trouve.
2. Tapez `bp chat`, choisissez une discussion avec les flèches, et appuyez sur Entrée.
3. Appuyez sur Échap, choisissez un message, et appuyez sur Entrée : son fil s’ouvre. Échap vous ramène, et `q` quitte.

Vous n’avez rien écrit : personne n’a été dérangé.

## Aller plus loin

- **Envoyer ce que dit une autre commande :** `make test | bp messages send general`.
- **Emoji :** `bp messages react general 11 👍`, ou `:code:` pour un emoji de l’espace de travail.
- **Un long message :** `--editor` ouvre votre éditeur de texte, et `--body-file note.md` prend un fichier.
- **Un terminal étroit** (moins de 76 caractères) montre les discussions ou les messages, pas les deux.

## Et ensuite ?

- [Les discussions privées](../private-chats/)
- Référence : [`bp chat`](../reference/chat/), [`bp chats`](../reference/chats/), [`bp messages`](../reference/messages/), [`bp poll`](../reference/poll/), [`bp calls`](../reference/calls/), [`bp presence`](../reference/presence/)
