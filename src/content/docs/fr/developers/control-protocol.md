---
title: Le protocole de contrôle
description: busypeople-control.v1, la connexion que chaque SFU et chaque serveur TURN ouvre vers l’API - messages, livraison, reconnexion et codes de fermeture.
sidebar: { order: 10 }
translationOf: '7e626d31e61d'
---

Chaque SFU et chaque serveur TURN (un **nœud**) garde une WebSocket ouverte vers l’API : le **canal de contrôle**. Le nœud y reçoit sa configuration, et y dit ce qui se passe dans ses appels.

Cette page décrit la version 1, `busypeople-control.v1`. Elle est interne à une instance : faites tourner les nœuds dans la version du serveur.

## Pourquoi c’est le nœud qui appelle

- **Rien à ouvrir.** Un nœud n’a pas de port de contrôle à protéger, et fonctionne derrière un NAT.
- **Rien à partager.** Un nœud a besoin de deux valeurs : l’adresse publique de l’API et sa propre clé. Il n’a pas accès à la base de données, au cache ni au broker, et ne voit jamais la clé qui chiffre les réglages.
- **Rien à mettre à jour à la main.** Les clés, les adresses STUN et les réglages des métriques arrivent par le canal, et leurs changements aussi.

Le SFU intégré parle le même protocole, par une connexion interne au processus.

## La connexion

| Élément          | Valeur                                                                                     |
| ---------------- | ------------------------------------------------------------------------------------------ |
| Adresse          | `/sfu/control` sous l’adresse publique de l’API, pour les SFU comme pour les serveurs TURN |
| Sous-protocole   | `busypeople-control.v1`                                                                    |
| Authentification | `Authorization: Bearer <clé du nœud>` à l’ouverture                                        |
| Trames           | Du texte JSON, 1 Mio au plus                                                               |
| Battement        | Un ping WebSocket toutes les 10 s, des deux côtés. Fermeture après 30 s de silence         |
| Premier message  | `hello` dans les 10 s, auquel `welcome` répond dans les 30 s                               |

Avant l’ouverture, l’API peut répondre :

| Statut | Quand                                                                     |
| ------ | ------------------------------------------------------------------------- |
| 400    | Ce n’est pas une WebSocket, ou aucun sous-protocole `busypeople-control.` |
| 401    | La clé est inconnue, ou a été révoquée                                    |
| 429    | Plus de 30 essais en une minute depuis cette adresse IP                   |
| 503    | L’API n’a pas pu vérifier la clé : il faut réessayer                      |

## L’arrivée d’un nœud

```mermaid
sequenceDiagram
  participant N as SFU
  participant A as Instance de l’API
  participant D as Base de données
  participant R as Broker
  N->>A: ouverture, avec la clé du nœud
  A->>D: trouver le nœud
  A-->>N: 101
  N->>A: hello, avec ses salons et leurs appareils
  A->>D: enregistrer la session, qui remplace toute autre
  A->>R: s’abonner aux espaces de travail de ces salons
  Note over A: les événements du broker attendent à partir d’ici
  A->>D: comparer les salons et les appels
  A->>N: welcome, avec la configuration et ce qui a changé
  A->>N: les événements qui attendaient
  N->>A: load, puis les événements pas encore acquittés
  A-->>N: ack
```

L’API s’abonne **avant** de comparer. Un événement qui arrive entre les deux attend, donc rien ne se perd.

`welcome` contient les appels qui ont pris fin et les appareils d’invités partis pendant l’absence du nœud. Le nœud applique d’abord la configuration, puis le reste. Voyez [Comparer les salons et les appels](../calls-nodes/#comparer-les-salons-et-les-appels).

Une connexion qui ne dit jamais `hello` ne remplace personne : la session est enregistrée au `hello`, pas à l’ouverture.

## Les messages

Tous ont la même enveloppe. `id` est un UUIDv7, et un `ack` porte l’identifiant du message qu’il acquitte :

```json
{
    "id": "<uuid>",
    "type": "room_opened",
    "data": { "workspace": "<uuid>", "call": "<uuid>" }
}
```

```json
{ "id": "<le même uuid>", "type": "ack" }
```

### Du nœud à l’API

| Type            | Envoyé par | Données                                                                             | Ce que fait l’API                                                        |
| --------------- | ---------- | ----------------------------------------------------------------------------------- | ------------------------------------------------------------------------ |
| `hello`         | Tous       | `version`, `boot_id`, `started_at`, `clock`, `public_ips`, `rooms`                  | Compare les salons, puis répond `welcome`                                |
| `load`          | Tous       | `rooms` et `devices`, ou `relays` ; `bandwidth_out` en bit/s ; `cpu` en pourcentage | L’enregistre. C’est le signe de vie du nœud, toutes les 10 s             |
| `room_opened`   | SFU        | `workspace`, `call`                                                                 | Écoute cet espace de travail. Répond `call_ended` si l’appel est terminé |
| `room_closed`   | SFU        | `workspace`, `call`                                                                 | Cesse d’écouter, après le dernier salon de l’espace de travail           |
| `device_left`   | SFU        | `workspace`, `chat`, `call`, `user`, `device`, `guest`                              | Retire l’appareil de l’appel                                             |
| `quota_reached` | SFU        | `workspace`, `chat`, `call`                                                         | Met fin à l’appel : l’espace de travail n’a plus d’heures d’appel        |
| `rooms`         | SFU        | `rooms`                                                                             | Compare de nouveau. C’est la réponse à `list_rooms`                      |

`device_left` ne concerne qu’un appareil qui a décroché et n’est pas revenu dans les 10 secondes. Celui qui part normalement le dit lui-même à l’API. `chat` est absent pour l’appel d’un événement du calendrier.

### De l’API au nœud

| Type             | Envoyé à | Données                                             | Ce que fait le nœud                                                      |
| ---------------- | -------- | --------------------------------------------------- | ------------------------------------------------------------------------ |
| `welcome`        | Tous     | `config`, `ended_calls`, `removed_devices`, `clock` | L’applique, puis envoie sa charge et ses événements en attente           |
| `config`         | Tous     | Toute la configuration                              | Remplace celle qu’il a                                                   |
| `call_ended`     | SFU      | `call`, `reason`                                    | Ferme le salon (4410), et refuse ses jetons                              |
| `guest_removed`  | SFU      | `call`, `guest`, `issued_before`                    | Ferme les sessions de l’invité (4403), et refuse les jetons plus anciens |
| `device_removed` | SFU      | `call`, `guest`, `device`, `issued_before`          | De même pour un seul appareil (4401)                                     |
| `list_rooms`     | SFU      | Aucune                                              | Répond `rooms`                                                           |

`issued_before` est une heure Unix en millisecondes, à l’horloge de l’API : un invité réinvité reçoit un jeton plus récent, qui marche.

Aucun message ne sert à vider un nœud. Le vider change seulement où l’API place les nouveaux appels.

Un nœud ignore un type qu’il ne connaît pas, avec un avertissement, puisque l’API peut être plus récente. L’API est plus stricte : un message inconnu ferme la connexion avec 4400, tout comme un message autre que `load` ou `ack` venant d’un serveur TURN après `hello`.

### La configuration

Elle est toujours envoyée en entier. Pour un SFU :

```json
{
    "node": "<uuid>",
    "state": "active",
    "url": "wss://sfu-1.calls.example.com",
    "room_keys": [{ "id": "<id de la clé>", "public": "<base64>" }],
    "stun_urls": ["stun:turn-1.example.com:3478"],
    "metrics": { "enabled": false }
}
```

Un serveur TURN reçoit `turn_keys` à la place d’`url`, `room_keys` et `stun_urls`. Dans les deux listes, la clé actuelle vient en premier. L’API renvoie la configuration quand un nœud, une clé ou un réglage dont elle est faite change, et la vérifie chaque minute au cas où une annonce se serait perdue.

## La livraison

Les deux sens ne fonctionnent pas de la même façon.

**Depuis le nœud.** Il garde `room_opened`, `room_closed`, `device_left` et `quota_reached` jusqu’à leur acquittement, et les renvoie, dans l’ordre, après une reconnexion.

- L’API acquitte `device_left` et `quota_reached` une fois qu’ils sont enregistrés dans sa boîte d’envoi. Si cela échoue, elle ferme avec 1011, sans acquitter, et le nœud les renvoie.
- Le nœud garde 4 096 événements, puis abandonne le plus ancien. La comparaison suivante des salons rattrape ceux-là.
- Un `device_left` encore en attente est abandonné quand l’appareil revient. Une longue coupure ne peut pas retirer quelqu’un qui est dans l’appel.
- `load` n’est jamais gardé : le suivant vaut mieux.

**Depuis l’API.** Rien n’est renvoyé. Le nœud acquitte, ce qui dit à l’API combien de temps cela a pris, et quelle clé le nœud détient. Après une coupure, la comparaison des salons remplace ce qui a été manqué. Cela marche même quand le nœud revient vers une autre instance de l’API, qui ne sait rien de la première connexion.

Un message peut arriver deux fois : le traiter deux fois a le même effet qu’une.

## La reconnexion

| Comment la connexion a pris fin                     | Quand le nœud réessaie                                                  |
| --------------------------------------------------- | ----------------------------------------------------------------------- |
| 1001 : l’instance de l’API s’arrête                 | Dans la seconde                                                         |
| Tout autre échec                                    | Après 0,5 s, puis deux fois plus longtemps à chaque essai, jusqu’à 30 s |
| 401, 4401, 4409, 4426 : un administrateur doit agir | Après une minute                                                        |

Les délais ont une part de hasard, pour que tous les nœuds ne reviennent pas ensemble. Une connexion qui a duré 30 s ramène le délai à 0,5 s.

### Les codes de fermeture

| Code | Sens                                                               |
| ---- | ------------------------------------------------------------------ |
| 1000 | Le nœud s’arrête                                                   |
| 1001 | L’instance de l’API s’arrête : se connecter à une autre            |
| 1011 | L’API a échoué, par exemple à enregistrer un événement : réessayer |
| 4400 | Un message est invalide, ou n’est pas à sa place                   |
| 4401 | La clé du nœud a été révoquée, ou le nœud a été supprimé           |
| 4409 | Un autre processus s’est connecté avec la même clé                 |
| 4426 | L’API ne parle pas cette version du protocole                      |

## Plusieurs instances de l’API

Un nœud est connecté à une instance, n’importe laquelle. Au `hello`, l’instance inscrit la session sur la ligne du nœud. Quand un nœud se connecte ailleurs, la première instance voit au `load` suivant, 10 secondes plus tard au plus, qu’elle a été remplacée, et ferme avec 4409.

`boot_id` nomme le processus. Un nœud qui se reconnecte garde le même, un nœud redémarré en a un nouveau. Quand un processus remplacé revient, c’est que deux se partagent la clé, et l’API le signale par `key_conflict_at`.

## Les métriques

Sur chaque nœud :

| Métrique                                | Type     | Ce qu’elle dit                                      |
| --------------------------------------- | -------- | --------------------------------------------------- |
| `bp_callcontrol_channel_connected`      | jauge    | 1 tant qu’il est connecté à l’API                   |
| `bp_callcontrol_channel_events_waiting` | jauge    | Les événements pas encore acquittés                 |
| `bp_callcontrol_channel_resent_total`   | compteur | Les événements renvoyés après une reconnexion       |
| `bp_callcontrol_channel_dropped_total`  | compteur | Les événements abandonnés, trop nombreux à attendre |

Sur chaque serveur d’API :

| Métrique                                 | Type        | Ce qu’elle dit                                                             |
| ---------------------------------------- | ----------- | -------------------------------------------------------------------------- |
| `bp_callnodes_control_nodes`             | jauge       | Les nœuds connectés à cette instance, par `kind`                           |
| `bp_callnodes_control_messages_total`    | compteur    | Les messages, par `direction` et `type`                                    |
| `bp_callnodes_control_ack_seconds`       | histogramme | Le temps qu’un nœud met à acquitter, par `type`                            |
| `bp_callnodes_control_resyncs_total`     | compteur    | Les connexions de SFU dont les salons ont été comparés                     |
| `bp_callnodes_control_differences_total` | compteur    | Les différences corrigées : `call_ended`, `guest_removed` ou `device_left` |

## Et ensuite ?

- [Le groupe de nœuds](../calls-nodes/)
- [Jetons de salon et identifiants TURN](../room-tokens/)
- Le code : [`callcontrol`](https://github.com/busypeopleapp/server/tree/main/internal/pkg/callcontrol), et le côté de l’API dans [`callnodes`](https://github.com/busypeopleapp/server/tree/main/internal/pkg/callnodes)
