---
title: Jetons de salon et identifiants TURN
description: Comment un appareil prouve à un SFU et à un serveur TURN qu’il peut s’en servir, et comment se renouvellent les clés derrière ces preuves.
sidebar: { order: 12 }
translationOf: 'ef6d17ad565e'
---

Dans un appel, un appareil reçoit deux preuves de l’API : un **jeton de salon** pour le SFU, et des **identifiants** pour les serveurs TURN. Les deux se vérifient sans interroger l’API, et les deux expirent.

| Preuve            | Fabriquée avec                                  | Ce que détient le nœud | Donc un nœud pris                                    |
| ----------------- | ----------------------------------------------- | ---------------------- | ---------------------------------------------------- |
| Jeton de salon    | Une clé privée Ed25519, que seule l’API possède | La clé publique        | Peut vérifier des jetons, jamais en fabriquer        |
| Identifiants TURN | Un secret partagé avec les serveurs TURN        | Le même secret         | Peut en fabriquer, jusqu’au renouvellement de la clé |

## Les jetons de salon

Un jeton est `<claims>.<signature>`, les deux en base64url sans remplissage. Les claims sont du JSON :

| Claim                | Ce qu’il dit                                                                             |
| -------------------- | ---------------------------------------------------------------------------------------- |
| `node`               | Le SFU auquel il est destiné. Tout autre le refuse                                       |
| `kid`                | L’identifiant de la clé qui l’a signé                                                    |
| `ws`, `chat`, `call` | L’espace de travail, la discussion et l’appel. Pas de `chat` pour l’appel d’un événement |
| `user`, `device`     | Qui entre, et depuis quel appareil                                                       |
| `kind`               | Un appel audio ou vidéo                                                                  |
| `guest`              | Un invité, sans compte                                                                   |
| `iat`                | Invités seulement : quand il a été signé, en millisecondes                               |
| `max`                | Le plus de personnes dans l’appel, si l’espace de travail a une limite                   |
| `ends`               | Quand l’espace de travail aura épuisé ses heures d’appel, s’il a une limite              |
| `exp`                | Quand il expire                                                                          |

Il dure **1 heure**, et **10 minutes** pour un invité. L’application web en obtient un autre 2 minutes avant la fin, en rejoignant de nouveau l’appel auprès de l’API, et le donne au SFU sans quitter le salon.

Le SFU refuse un jeton quand :

- la signature ne vient pas d’une clé qu’il détient ;
- `node` désigne un autre SFU : un jeton volé sur l’un ne sert à rien sur les autres ;
- il a expiré ;
- son appel est terminé, même si le jeton n’a pas expiré ;
- c’est celui d’un invité, signé avant que cet invité soit retiré. C’est à cela que sert `iat`.

> [!NOTE]
> Le SFU et l’API doivent s’accorder sur l’heure. Le nœud compare les horloges quand il se connecte, et note un avertissement au-delà de 5 secondes d’écart.

## Les identifiants TURN

Ils suivent la convention habituelle des serveurs TURN, « TURN REST API », que d’autres serveurs comme coturn comprennent :

| Champ      | Valeur                                                                     |
| ---------- | -------------------------------------------------------------------------- |
| `username` | `<expiration>:<utilisateur>:<id de la clé>`, l’expiration en secondes Unix |
| `password` | Le HMAC-SHA1 du nom d’utilisateur avec le secret, en base64                |

Avec votre propre secret dans `calls.turn_secret`, il n’y a pas d’identifiant de clé : `<expiration>:<utilisateur>`. C’est pour les serveurs TURN qui ne sont pas des nœuds.

Un relais déjà ouvert peut être prolongé jusqu’à 12 heures après l’expiration de ses identifiants, la durée du plus long appel : les navigateurs ne peuvent pas changer les identifiants d’un relais ouvert.

## Où sont les clés

L’API fabrique les clés elle-même, et les garde dans la base de données, chiffrées avec `SETTINGS_KEY`. Les nœuds reçoivent les leurs par le canal de contrôle, et ne les gardent qu’en mémoire. Aucun écran, aucune route, aucune commande ne montre un secret.

## Un renouvellement, étape par étape

Chaque clé se renouvelle tous les 90 jours, ou quand un administrateur le demande. Personne n’est coupé :

```mermaid
sequenceDiagram
  participant A as API
  participant N as Nœuds
  A->>A: fabriquer la nouvelle clé
  A->>N: configuration : nouvelle clé, clé précédente
  Note over A: un nœud reçoit des jetons signés avec la clé qu’il a acquittée
  N-->>A: ack, un nœud après l’autre
  Note over A: tous les nœuds l’ont
  Note over A,N: la clé précédente marche encore 1 heure
  A->>A: supprimer la clé précédente
  A->>N: configuration : la nouvelle clé seule
```

1. **La nouvelle clé est envoyée** à chaque nœud connecté, avec la précédente.
2. **Chaque SFU change à son rythme.** L’API signe avec la clé la plus récente que ce SFU a acquittée : un SFU ne reçoit donc jamais un jeton qu’il ne peut pas vérifier. Les identifiants TURN servent pour deux serveurs à la fois : ils changent quand tous les serveurs TURN en service ont la nouvelle clé.
3. **L’attente prend fin** quand tous les nœuds `up` ou `down` l’ont. Ceux qui sont perdus ou jamais connectés ne comptent pas : ils reçoivent les clés en se connectant. Jusque-là, la clé est **en cours de renouvellement**, et un autre renouvellement est refusé avec `CallKeyRotating`.
4. **La clé précédente marche encore une heure**, aussi longtemps que les jetons qu’elle a signés, puis elle est supprimée. Une clé TURN précédente est gardée 12 heures en tout, seulement pour prolonger les relais déjà ouverts : `opens_until` dit au serveur quand cesser d’en ouvrir de nouveaux avec elle.

Tant que `calls.turn_secret` est rempli, c’est la seule clé TURN, et elle ne se renouvelle jamais d’elle-même.

## Supprimer une clé qui a fuité

Un renouvellement normal garde la clé précédente en vie une heure au moins. Après une fuite, renouvelez avec `drop_old` : toutes les clés précédentes sont supprimées d’un coup.

| Clé            | Ce qui s’arrête                                                                                                   | Ce que voient les personnes                                                                             |
| -------------- | ----------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| Clé des salons | Chaque SFU ferme les sessions ouvertes avec les anciennes clés (4401), et garde leur place 10 secondes            | Une courte coupure : l’application obtient un nouveau jeton et revient d’elle-même                      |
| Clé TURN       | Les relais ouverts avec les anciennes clés ne peuvent plus être prolongés, et prennent fin en moins de 10 minutes | Ceux qui ont besoin d’un relais perdent les médias : il leur faut un autre chemin, ou rejoindre l’appel |

Un nœud qui n’est pas connecté abandonne les anciennes clés à son retour.

Ce qu’il faut renouveler dépend de ce qui a fuité :

| Ce qui a fuité                          | Que faire                                                                                                       |
| --------------------------------------- | --------------------------------------------------------------------------------------------------------------- |
| La clé d’un nœud                        | La remplacer, en révoquant l’ancienne sur-le-champ                                                              |
| Un serveur TURN a été pris              | Supprimer le nœud, puis renouveler la clé TURN avec `drop_old` : la suppression seule la renouvelle normalement |
| Un SFU a été pris                       | Supprimer le nœud. Il ne détenait que des clés publiques : la clé des salons peut rester                        |
| La base de données, avec `SETTINGS_KEY` | Renouveler les deux clés avec `drop_old`, et changer tous les autres secrets de l’instance                      |

[Surveiller les serveurs d’appels et régler un problème](../../instance/watch-calls-servers/) montre où cliquer. L’écran appelle « clé des appels » la clé des salons.

## Et ensuite ?

- [Comment fonctionnent les appels](../how-calls-work/)
- [Le protocole du navigateur](../../server/deploy/calls/#connecting), où sert le jeton, en anglais
- Le code : [`internal/pkg/roomtoken`](https://github.com/busypeopleapp/server/tree/main/internal/pkg/roomtoken)
