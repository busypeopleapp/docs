---
title: Gérer un espace de travail avec bp
description: Pour les administrateurs d’un espace. Membres, groupes, réglages, personnes externes et intégrations, depuis le terminal.
sidebar: { order: 12 }
translationOf: 'fda965e74d81'
---

Cette page est pour les **administrateurs d’un espace de travail** : les personnes qui invitent ses membres et choisissent ses réglages. Si vous n’en êtes pas un, `bp` répond que vous n’avez pas le droit. Les règles sont expliquées dans [S’occuper d’un espace de travail](../../workspace/look-after-a-workspace/) ; voici les commandes.

## Les membres

```sh
bp members invite "Hugo Blanc <hugo@example.com>" --group Bénévoles --project portes-ouvertes
bp members list --status invited
bp members resend hugo@example.com
```

Écrivez le nom et l’e-mail ensemble, entre guillemets. Un e-mail invite la personne à choisir un mot de passe. Si le serveur n’envoie pas d’e-mails, `bp` vous donne le lien à lui transmettre.

| Vous voulez                           | Tapez                                                    |
| ------------------------------------- | -------------------------------------------------------- |
| Changer le nom, le poste de quelqu’un | `bp members update hugo@example.com --position Bénévole` |
| Nommer un administrateur              | `bp members admin grant karim@example.com`               |
| Lui retirer ce rôle                   | `bp members admin revoke karim@example.com`              |
| Déconnecter quelqu’un partout         | `bp members sign-out karim@example.com`                  |
| Retirer quelqu’un                     | `bp members remove hugo@example.com`                     |

`bp members list` seul ouvre une liste en plein écran, où les mêmes actions ont des touches, affichées en bas.

## Les groupes

Un **groupe** réunit des membres, pour les mentionner ou partager des pages avec eux d’un seul coup.

```sh
bp groups create Bénévoles --member zoe@example.com
bp groups members add Bénévoles hugo@example.com
bp groups show Bénévoles
```

## Les réglages

```sh
bp workspace settings list               # tous
bp workspace settings list --changed     # ceux qui diffèrent de la valeur par défaut
bp workspace settings get calendars.free_slot_minutes
bp workspace settings set calendars.free_slot_minutes 45
bp workspace settings set calendars.free_slot_minutes --default
```

`get` explique le réglage et ce qu’il accepte. [Changer les réglages de l’espace de travail](../../workspace/settings/) dit ce qu’ils changent.

| Aussi                                                                 | Pour                                                                       |
| --------------------------------------------------------------------- | -------------------------------------------------------------------------- |
| `bp workspace update --name "Acme"`                                   | Le nom et la description                                                   |
| `bp workspace work-hours set --day mon-fri=09:00-18:00 --day sat=off` | Les horaires de travail (`mon-fri` : du lundi au vendredi, `sat` : samedi) |
| `bp workspace encryption get`                                         | Ce qu’autorisent les discussions privées                                   |
| `bp workspace emoji add portes_ouvertes logo.png`                     | Un emoji personnalisé                                                      |
| `bp workspace read-first pin <page>`                                  | Les pages que les nouveaux lisent en premier                               |

## Les personnes de l’extérieur

```sh
bp guests list --state pending
bp guests revoke lea@example.com
```

Une **personne externe** n’est pas membre : elle ouvre une page ou un appel avec un lien reçu par e-mail. `revoke` désactive tous ses liens d’un coup. Voyez [Suivre les personnes invitées de l’extérieur](../../workspace/external-people/).

## La connexion de l’organisation

```sh
bp workspace domains add example.com
bp workspace domains verify example.com
bp workspace idp add --kind oidc --name "Example"
```

Prouvez d’abord que le domaine de vos e-mails est à vous : `add` montre une ligne à mettre dans son DNS, et `verify` la cherche. Ajoutez ensuite votre **fournisseur d’identité**, le service qui connaît les comptes de votre organisation. `idp add` ouvre dans votre éditeur ce qu’il faut remplir. Il reste désactivé jusqu’à `bp workspace idp update "Example" --enabled on`. Voyez [Utiliser les comptes de votre organisation](../../workspace/single-sign-on/).

## Les intégrations

Une **intégration** est un robot qui travaille dans l’espace, comme celui qui annonce ce que fait un autre service.

```sh
bp integrations preview https://bot.example.com/manifest.json   # ce qu’elle demande
bp integrations add https://bot.example.com/manifest.json
bp integrations calls "Example bot"        # ce qu’elle a fait
bp integrations deliveries "Example bot" --failed
bp integrations remove "Example bot"
```

L’adresse est donnée par la personne qui a créé l’intégration. Lisez ce qu’elle demande avant d’accepter. Voyez [Ajouter une intégration](../../workspace/integrations/).

## Un exemple

Dix bénévoles arrivent pour les portes ouvertes. Alice a leurs noms dans un fichier, `benevoles.txt`, un par ligne, comme `Hugo Blanc <hugo@example.com>`. Elle tape, sur macOS ou Linux :

```sh
while read -r personne; do
  bp members invite "$personne" --group Bénévoles </dev/null
done < benevoles.txt
```

Chacun reçoit une invitation. Le lendemain, `bp members list --status invited` montre qui n’est pas encore venu.

## Essayez vous-même

Ceci ne change rien :

1. `bp workspace show` donne la taille de votre espace, et les limites de son forfait s’il en a un.
2. `bp workspace settings list --changed` montre ce qui a été changé depuis le début.
3. `bp members list --role admin` montre qui d’autre est administrateur. Un seul administrateur, c’est un risque : voyez [S’occuper d’un espace de travail](../../workspace/look-after-a-workspace/).

## Et ensuite ?

- Référence : [`bp members`](../reference/members/), [`bp groups`](../reference/groups/), [`bp workspace`](../reference/workspace/), [`bp guests`](../reference/guests/), [`bp integrations`](../reference/integrations/)
