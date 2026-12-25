---
title: Le groupe de nœuds
description: Comment les SFU et les serveurs TURN sont enregistrés et surveillés, comment l’API en choisit un pour un appel, et ce qui se passe quand l’un d’eux se vide ou se perd.
sidebar: { order: 11 }
translationOf: '0c2cc3915c29'
---

Les SFU et les serveurs TURN d’une instance sont ses **nœuds**. L’API garde une ligne pour chacun dans la base de données, choisit parmi eux, et leur parle par [le canal de contrôle](../control-protocol/).

## L’enregistrement et les clés

Un administrateur de l’instance enregistre un nœud avant son démarrage. L’API répond avec la clé du nœud, qu’on ne peut pas relire :

- C’est `bpn_`, puis 32 octets aléatoires en base64url. La base de données n’en garde que le SHA-256.
- Elle désigne le nœud : un nœud ne dit pas lequel il est, sa clé le dit.
- Une clé est pour un seul processus. À deux, chaque connexion ferme l’autre (4409), et `key_conflict_at` le signale pendant 10 minutes.

| Champ       | Règle                                                                                                               |
| ----------- | ------------------------------------------------------------------------------------------------------------------- |
| `kind`      | `sfu` ou `turn`. Ne change jamais                                                                                   |
| `name`      | De 1 à 128 caractères, unique                                                                                       |
| `url`       | SFU : son adresse `wss://` ou `ws://`, pour les navigateurs. Ni utilisateur, ni mot de passe, ni fragment           |
| `turn_urls` | Serveur TURN : de 1 à 8 adresses                                                                                    |
| `capacity`  | De 1 à 100 000 : des appareils pour un SFU, des relais pour un serveur TURN. Un poids pour comparer, pas une limite |
| `region`    | Jusqu’à 64 caractères. Pour les humains seulement : l’API ne s’en sert pas pour choisir                             |
| `state`     | `active` ou `draining`                                                                                              |

Remplacer une clé en crée une deuxième. L’ancienne marche jusqu’à la première utilisation de la nouvelle, puis sa connexion se ferme avec 4401. Avec `drop_old`, l’ancienne cesse de marcher sur-le-champ.

`INIT_CALLS_NODES` enregistre des nœuds avec des clés fabriquées d’avance, à l’installation de l’instance. Voyez [le SFU](../../server/deploy/calls/#standalone-production-and-scaling), en anglais.

**Le SFU intégré** s’enregistre lui-même, sous le nom `embedded`. Sa capacité est la moitié de ses ports UDP. L’API ne permet ni de le changer, ni de le supprimer, et il disparaît une fois perdu.

## L’état et la santé

Deux choses qui ne dépendent pas l’une de l’autre : l’**état** (`state`) est ce que veut un administrateur, la **santé** (`health`) est ce que voit l’API.

```mermaid
stateDiagram-v2
  registered: registered
  [*] --> registered
  registered --> up: première connexion
  up --> down: 30 s sans signe de vie
  down --> up: se reconnecte
  down --> lost: 5 min down
  lost --> up: se reconnecte
```

| Santé        | Sens                                           | Nouveaux appels                      | Appels en cours |
| ------------ | ---------------------------------------------- | ------------------------------------ | --------------- |
| `registered` | Jamais connecté                                | Non                                  | Aucun           |
| `up`         | A donné signe de vie ces 30 dernières secondes | Oui                                  | Continuent      |
| `down`       | Se tait depuis plus de 30 s                    | Seulement quand aucun SFU n’est `up` | Continuent      |
| `lost`       | `down` depuis 5 min                            | Non                                  | L’API y met fin |

Un nœud qui se vide ne prend rien de nouveau, quelle que soit sa santé.

Un seul serveur d’API vérifie tous les nœuds, toutes les 30 secondes. Il compte les 5 minutes à partir de la vérification qui a trouvé le nœud muet : un nœud est donc perdu environ 6 minutes après son dernier signe de vie.

**L’absence de l’API ne compte pas.** Quand la vérification précédente date de plus de 90 secondes, c’est l’API qui était absente, et aucun nœud ne pouvait la joindre. Les nœuds muets retrouvent alors leurs 5 minutes entières. Un long arrêt de l’API ne met fin à aucun appel.

## Choisir un SFU

L’API choisit au moment d’enregistrer l’appel, dans la même transaction :

1. Le SFU intégré, s’il est `up`.
2. Sinon, parmi les SFU `active` et `up`, celui qui a le plus petit rapport appareils ÷ capacité. À égalité, le premier enregistré.
3. Sinon, le SFU `active` et `down` vu le plus récemment : son canal est peut-être coupé alors que ses médias passent.
4. Sinon, aucun. `NoMediaServer` (503) si au moins un SFU est enregistré ; un appel sans médias s’il n’y en a pas.

Les appareils sont comptés dans la base de données, et non pris dans le dernier `load`, qui peut dater de 10 secondes. Quand tous les SFU sont pleins, l’appel va quand même au moins chargé, et l’API note un avertissement.

Un appel ne déménage jamais, et n’est jamais réparti entre deux SFU. Un appel enregistré sans SFU en reçoit un à la prochaine arrivée.

### Puis les serveurs TURN

Ils sont choisis pour chaque appareil, chaque fois qu’il commence, rejoint ou renouvelle : les deux au plus petit rapport relais ÷ capacité, parmi ceux qui sont `active` et `up`. Le hasard départage les égaux, pour que des appareils qui arrivent ensemble se répartissent.

Les adresses `turn:` du réglage `calls.ice_urls` ne servent que si aucun nœud ne le peut. Ses adresses `stun:` sont toujours données.

## Vider un nœud sans conflit

Vider un nœud, puis le supprimer une fois vide, ne doit jamais y laisser un appel. Un verrou sur la ligne du nœud s’en charge :

```mermaid
sequenceDiagram
  participant C as Quelqu’un lance un appel
  participant D as Base de données
  participant A as Un administrateur vide le SFU
  C->>D: choisir le SFU, FOR SHARE sur sa ligne
  A->>D: passer à draining, FOR UPDATE sur la même ligne
  Note over A,D: attend
  C->>D: enregistrer l’appel, commit
  D-->>A: reprend
  Note over A: l’appel est déjà compté
```

Les placements ne s’attendent pas entre eux. Un changement du nœud attend ceux qui sont en cours, et les placements suivants voient le nouvel état. Une suppression compte les appels une fois qu’elle tient le verrou.

Un nœud est **utilisé** (`in_use`) tant que :

- un SFU a des appels en cours ;
- un serveur TURN est `up` avec des relais, ou se vide depuis moins d’une minute, car des appareils ouvrent peut-être encore des relais avec les adresses qu’ils viennent de recevoir.

Supprimer un nœud utilisé est refusé avec `CallNodeInUse`, sauf avec `force`, qui met fin à ses appels. Supprimer un serveur TURN renouvelle aussi la clé TURN, puisque ce serveur la connaissait.

## Les nœuds perdus

Quand un SFU est perdu, l’API met fin à ses appels avec la raison `empty`, comme si tout le monde était parti. On peut lancer un nouvel appel, qui va à un autre SFU.

Si le SFU était seulement coupé de l’API, il transporte encore les médias. Quand il se reconnecte, la comparaison montre que ses appels ont pris fin, et il ferme leurs salons.

## Comparer les salons et les appels

Un SFU dit dans `hello` quels salons et quels appareils il a. L’API les compare à ses appels, et c’est elle qui a raison, sauf sur ceux qui ont décroché :

| Sur le SFU                   | Dans la base de données                           | Alors                                                        |
| ---------------------------- | ------------------------------------------------- | ------------------------------------------------------------ |
| Un salon                     | L’appel est terminé, ou n’est pas sur ce SFU      | `call_ended` : le salon se ferme                             |
| L’appareil d’un invité       | Pas dans l’appel                                  | `device_removed` : il a été retiré pendant l’absence du nœud |
| L’appareil d’un membre       | Pas dans l’appel                                  | Rien : il est peut-être en train d’arriver                   |
| Aucun appareil correspondant | Un appareil dans l’appel depuis plus d’une minute | Il quitte l’appel, s’il manque encore 30 secondes plus tard  |

Le dernier cas est celui d’un SFU qui a redémarré : ses appareils ont 30 secondes pour revenir avant d’être retirés. L’API redemande avec `list_rooms` toutes les 30 secondes, jusqu’à ce que rien ne manque.

## Les routes

Pour les administrateurs de l’instance :

| Route                            | Ce qu’elle fait                                                 |
| -------------------------------- | --------------------------------------------------------------- |
| `GET /calls/nodes`               | Liste les nœuds, avec leur santé et leur charge                 |
| `POST /calls/nodes`              | En enregistre un. La seule réponse avec sa clé                  |
| `GET /calls/nodes/{id}`          | En lit un                                                       |
| `PATCH /calls/nodes/{id}`        | Le change : nom, adresses, région, capacité, état               |
| `POST /calls/nodes/{id}/key`     | Remplace sa clé. `drop_old` révoque l’ancienne sur-le-champ     |
| `DELETE /calls/nodes/{id}`       | Le supprime. `force`, même s’il est utilisé                     |
| `GET /calls/keys`                | L’état de la clé des salons et de la clé TURN, jamais un secret |
| `POST /calls/keys/{kind}/rotate` | Renouvelle `room` ou `turn`. `drop_old` supprime les autres     |

| Erreur              | Statut | Quand                                                                                  |
| ------------------- | ------ | -------------------------------------------------------------------------------------- |
| `CallNodeInUse`     | 409    | Supprimer un nœud utilisé, sans `force`                                                |
| `CallNodeNameUsed`  | 409    | Un autre nœud porte ce nom                                                             |
| `CallNodeEmbedded`  | 409    | Changer ou supprimer le SFU intégré                                                    |
| `CallKeyRotating`   | 409    | Renouveler une clé pendant que des nœuds attendent encore la dernière, sans `drop_old` |
| `CallTurnSecretSet` | 409    | Renouveler la clé TURN alors que `calls.turn_secret` est rempli                        |

Chaque changement est inscrit dans le journal d’administration. Dans un terminal, `bp admin nodes` utilise les mêmes routes : voyez [Adapter les serveurs d’appels à la charge](../../instance/scale-calls-servers/). La référence complète est la [description OpenAPI](https://github.com/busypeopleapp/server/blob/main/pkg/api/openapi.yaml).

## Et ensuite ?

- [Jetons de salon et identifiants TURN](../room-tokens/)
- [Surveiller les serveurs d’appels et régler un problème](../../instance/watch-calls-servers/)
- Le code : [`internal/pkg/callnodes`](https://github.com/busypeopleapp/server/tree/main/internal/pkg/callnodes)
