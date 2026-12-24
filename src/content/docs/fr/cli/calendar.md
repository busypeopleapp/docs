---
title: L’agenda avec bp
description: Voir votre agenda dans le terminal, créer des événements, inviter, et trouver quand tout le monde est libre.
sidebar: { order: 10 }
translationOf: 'b400d4c03cf1'
---

## Voir votre agenda

```sh
bp calendar                       # cette semaine
bp calendar --day --date demain   # une journée
bp calendar --month               # le mois
```

![La semaine du 11 janvier dans un terminal : les événements de chaque jour avec un point de la couleur de leur agenda, et les touches en bas.](../../../../assets/screenshots/fr/cli/agenda-light.webp)
![La semaine du 11 janvier dans un terminal : les événements de chaque jour avec un point de la couleur de leur agenda, et les touches en bas.](../../../../assets/screenshots/fr/cli/agenda-dark.webp)

| Touche        | Effet                                |
| ------------- | ------------------------------------ |
| `d`, `w`, `m` | Montre un jour, une semaine, un mois |
| ← et →        | Précédent et suivant                 |
| `t`           | Revient à aujourd’hui                |
| Entrée        | Ouvre l’événement                    |
| `o`           | L’ouvre dans l’application web       |
| `q`           | Quitte                               |

« occupé » remplace un événement dont vous ne pouvez pas voir les détails.

## Créer un événement

```sh
bp events create "Visiter la salle" --start "vendredi 14:00" --duration 45m \
  --attendee karim@example.com --location "Mairie"
```

Le `\` à la fin d’une ligne dit que la commande continue en dessous. Les personnes invitées reçoivent un e-mail. Sans `--duration`, l’événement dure une heure. Un jour sans heure, comme `--start vendredi`, crée un événement sur la journée entière.

| Ajoutez                         | Pour                                                                                                                                                     |
| ------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `--repeat weekly`               | Un événement qui revient : `daily` (chaque jour), `weekdays` (jours ouvrés), `weekly` (chaque semaine), `monthly` (chaque mois), `yearly` (chaque année) |
| `--call`                        | Un appel, que l’on rejoint dans l’application web                                                                                                        |
| `--calendar "Salle de réunion"` | Un autre agenda que celui par défaut                                                                                                                     |
| `--private`                     | Que les autres voient seulement que vous êtes occupé                                                                                                     |

## Trouver un moment

```sh
bp calendar free karim@example.com --duration 30m
```

```text
2026-12-24 07:00 – 07:30
```

C’est le premier moment où vous êtes tous les deux libres, dans les horaires de travail de l’espace et les 30 prochains jours.

## Répondre à une invitation

```sh
bp -n events invitations
bp events answer 01a2a2de-7db3-70d5-a7cd-c8042339ca03 yes
```

Le long numéro est l’identifiant de l’événement, que `-n` montre dans la première colonne. Répondez `yes` (oui), `maybe` (peut-être) ou `no` (non). Sans `-n`, la liste est en plein écran : choisissez l’événement et appuyez sur `y`, `m` ou `n`.

## Modifier ou supprimer un événement

```sh
bp -n events list                           # les 30 prochains jours, avec les identifiants
bp events update <événement> --start 15:00  # même jour, autre heure
bp events delete <événement>
```

Remplacez `<événement>` par son identifiant. Les personnes invitées sont prévenues par e-mail.

Pour un événement qui se répète, dites lesquels : `--occurrence vendredi` ne change que ce jour-là, `--scope following` ce jour-là et les suivants, et `--scope all` toute la série.

## Vos agendas

```sh
bp calendar list                            # les vôtres, et ceux que vous suivez
bp calendar list --shared                   # ceux de l’espace de travail
bp calendar subscribe "Vacances scolaires"  # en ajouter un aux vôtres
bp calendar hide "Vacances scolaires"       # le garder, sans l’afficher
bp calendar create Personnel
```

Pour voir vos événements dans l’application d’agenda de votre téléphone ou de votre ordinateur, `bp calendar app-passwords add Téléphone` donne le serveur, le nom d’utilisateur et un mot de passe à y taper. Le mot de passe n’est affiché qu’une fois. Voyez [Connecter une application d’agenda](../../calendar/connect-a-calendar-app/).

## Essayez vous-même

1. Tapez `bp events create "Pause déjeuner" --start "demain 12:30" --private`. Vous n’avez invité personne.
2. Tapez `bp calendar --day --date demain`. Il est là.
3. Appuyez sur `q`, copiez l’identifiant depuis `bp -n events list`, et tapez `bp events delete` et cet identifiant.

## Aller plus loin

- **Des règles précises :** `--repeat "FREQ=WEEKLY;BYDAY=MO,WE;COUNT=10"` suit la norme iCalendar : le lundi et le mercredi, dix fois.
- **Votre temps en chiffres :** `bp calendar stats --month`.
- **Un agenda partagé,** pour une salle par exemple, est créé par un administrateur de l’espace : `bp calendar create "Salle de réunion" --shared --no-overlap`.

## Et ensuite ?

- [Créer un événement](../../calendar/create-an-event/), dans l’application web
- Référence : [`bp calendar`](../reference/calendar/), [`bp events`](../reference/events/)
