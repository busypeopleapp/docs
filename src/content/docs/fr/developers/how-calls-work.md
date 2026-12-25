---
title: Comment fonctionnent les appels
description: Les éléments d’un appel, sa vie du début à la fin, ce qui est chiffré et où, et ce qui se passe quand un élément tombe.
sidebar: { order: 9 }
translationOf: 'f9514eeeb5e6'
---

Un appel passe par trois sortes de serveurs. Le serveur d’API décide, le SFU transporte les médias, et un serveur TURN les relaie pour les appareils qui ne peuvent pas joindre le SFU.

```mermaid
flowchart LR
  B[Navigateur] -->|HTTPS| API[Serveurs d’API]
  B -->|signalisation et médias| SFU
  B -.->|médias relayés| TURN
  TURN -.-> SFU
  SFU ==>|canal de contrôle| API
  TURN ==>|canal de contrôle| API
  API --> DB[(Base de données, cache, broker)]
```

| Élément       | Ce qu’il fait                                                                                                              | Ce qu’il connaît                                                   |
| ------------- | -------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------ |
| Serveur d’API | Commence et termine les appels, fait sonner, choisit les serveurs, signe les jetons. Il fait foi sur qui est dans un appel | Tout                                                               |
| SFU           | Un salon par appel : reçoit les pistes de chaque appareil, et les transmet aux autres. Il n’enregistre rien                | Ses propres salons, et des clés publiques pour vérifier les jetons |
| Serveur TURN  | Relaie les paquets entre un appareil et le SFU. Il n’enregistre rien                                                       | Les clés des identifiants TURN                                     |
| Navigateur    | Une socket de signalisation et deux connexions pair à pair par appel : une pour publier, une pour s’abonner                | Ce que l’API lui a donné pour cet appel                            |

Les SFU et les serveurs TURN s’appellent des **nœuds**. Les flèches du canal de contrôle partent d’eux : un nœud appelle l’API, jamais l’inverse. Voyez [Le protocole de contrôle](../control-protocol/).

## La vie d’un appel

```mermaid
sequenceDiagram
  participant B as Navigateur
  participant A as API
  participant S as SFU
  B->>A: commencer ou rejoindre l’appel
  A->>A: prendre le SFU de l’appel, ou en choisir un et l’enregistrer
  A->>A: signer un jeton pour ce SFU
  A-->>B: adresse et jeton du SFU, serveurs ICE
  B->>S: WebSocket, puis join avec le jeton
  S->>S: vérifier la signature, le nœud, l’expiration
  S-->>B: joined, avec ceux qui sont déjà là
  S->>A: room_opened, pour le premier appareil
  B->>S: publish_offer
  S-->>B: publish_answer
  S->>B: subscribe_offer, dès que d’autres publient
  B-->>S: subscribe_answer
  Note over B,S: médias, dans les deux sens
  B->>S: leave
  B->>A: quitter
  A->>S: call_ended, après le dernier appareil
```

1. **Commencer ou rejoindre.** `POST /chats/{id}/calls` commence un appel, et `POST /chats/{id}/calls/{call_id}/join` le rejoint. Les appels des événements et des invités ont leurs propres routes, avec la même réponse.
2. **Placement.** L’API choisit un SFU au moment d’enregistrer l’appel. L’appel le garde jusqu’à sa fin. Voyez [Le groupe de nœuds](../calls-nodes/#choisir-un-sfu).
3. **Accès.** La réponse contient `sfu` (`url`, `token`, `expires_at`) et `ice_servers` : les serveurs STUN, et jusqu’à deux serveurs TURN avec leurs identifiants. Voyez [Jetons de salon et identifiants TURN](../room-tokens/).
4. **Signalisation.** Le navigateur ouvre une WebSocket vers le SFU, et entre avec le jeton. Ce protocole, `busypeople-sfu.v1`, est décrit en anglais avec [le SFU](../../server/deploy/calls/#connecting) : ses [trames](../../server/deploy/calls/#frames), ses [codes de fermeture](../../server/deploy/calls/#close-codes) et ses [médias](../../server/deploy/calls/#media).
5. **Médias.** Opus pour le son, VP8 ou H.264 pour l’image, en trois tailles : chacun reçoit celle qu’il demande. Le SFU transmet des paquets, et ne transcode jamais.
6. **Rester.** Le jeton dure une heure, 10 minutes pour un invité. Le client rejoint de nouveau l’appel auprès de l’API pour en obtenir un autre, et l’envoie au SFU avec `refresh`.
7. **Fin.** L’appel se termine quand le dernier appareil part, quand quelqu’un y met fin pour tous, quand l’espace de travail a épuisé ses heures d’appel, ou au bout de 12 heures. L’API le dit au SFU, qui ferme le salon avec le code 4410 et la raison.

Si aucun SFU n’est enregistré, la réponse n’a pas de `sfu` : l’appel existe, sans médias. S’il y en a, mais qu’aucun ne peut le prendre, l’API répond 503 avec le type `NoMediaServer`.

## Ce qui est chiffré, et où

| Trajet                    | Chiffrement                                            | Qui peut lire les médias       |
| ------------------------- | ------------------------------------------------------ | ------------------------------ |
| Du navigateur au SFU      | DTLS-SRTP                                              | Le navigateur et le SFU        |
| À travers un serveur TURN | Le même, de bout en bout entre le navigateur et le SFU | Pas le serveur TURN            |
| Signalisation             | TLS, au proxy placé devant le SFU                      | Le navigateur et le SFU        |
| Canal de contrôle         | TLS                                                    | Il ne transporte pas de médias |

> [!IMPORTANT]
> Les appels ne sont pas chiffrés de bout en bout. **Le SFU voit les médias en clair, y compris ceux des discussions privées.** Les messages des discussions privées sont chiffrés de bout en bout ; leurs appels ne le sont pas. Qui contrôle un SFU peut voir et entendre les appels qu’il transporte : traitez-le avec le même soin que le serveur.

Ce que chaque serveur permettrait, dans de mauvaises mains :

| Pris            | Peut                                                               | Ne peut pas                                                                        |
| --------------- | ------------------------------------------------------------------ | ---------------------------------------------------------------------------------- |
| Un SFU          | Voir, entendre et terminer les appels qu’il transporte             | Fabriquer des jetons, agir sur les appels d’un autre nœud, lire la base de données |
| Un serveur TURN | Fabriquer des identifiants TURN, jusqu’au renouvellement de la clé | Lire les médias, entrer dans un appel                                              |

## Quand quelque chose tombe

Les appels en cours ne dépendent pas du serveur d’API :

| Ce qui arrive                                | Effet                                                                                                                  |
| -------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| L’API redémarre                              | Les appels continuent. Les nœuds se reconnectent à elle, ou à une autre instance                                       |
| Un appareil perd sa connexion                | Sa place est gardée 10 secondes. Ensuite, le SFU le dit à l’API, qui le retire de l’appel                              |
| Le canal de contrôle est coupé               | Les appels continuent. Ce qui s’est passé entre-temps est transmis et comparé à la connexion suivante                  |
| Il reste coupé plus de 5 minutes             | L’API met fin aux appels de ce SFU, qui ferme leurs salons quand il se reconnecte                                      |
| Un SFU redémarre                             | Ses médias s’arrêtent. Les appareils qui ne reviennent pas sont retirés de leur appel                                  |
| Un SFU démarre pendant que l’API est absente | Il répond 503 à toute entrée, jusqu’à ce que l’API lui donne une configuration                                         |
| Un serveur TURN s’arrête                     | Seuls les appareils qu’il relaie perdent leurs médias, jusqu’à trouver un autre chemin, comme le deuxième serveur reçu |

Le SFU intégré fait exception : il tourne dans le serveur d’API, donc redémarrer l’un, c’est redémarrer l’autre.

## Et ensuite ?

- [Le protocole de contrôle](../control-protocol/), entre les nœuds et l’API
- [Le groupe de nœuds](../calls-nodes/) : enregistrement, santé, placement
- [Jetons de salon et identifiants TURN](../room-tokens/)
- Pour faire tourner ces serveurs : [Choisir comment fonctionnent les appels](../../instance/how-calls-run/)
