---
title: Le fonctionnement du serveur
description: Les éléments d’une instance de BusyPeople, et dans quel ordre les déployer.
translationOf: '0f3d983348f6'
---

Une instance se compose de quelques éléments, que vous pouvez faire tourner sur une seule machine Linux :

```mermaid
flowchart LR
  B[Navigateur] -->|https| P[Proxy frontal]
  P --> W[Application web]
  P --> S[Serveur d’API]
  S --> D[(PostgreSQL)]
  S --> C[(Cache)]
  S --> Q[Broker de messages]
  S --> F[(Stockage de fichiers)]
  B <-->|audio et vidéo| M[SFU, serveur média des appels]
  B <-.->|quand un pare-feu bloque le SFU| T[Serveur TURN]
  T <-.-> M
  M -->|canal de contrôle| S
  T -->|canal de contrôle| S
```

| Élément              | Rôle                                                                                           |
| -------------------- | ---------------------------------------------------------------------------------------------- |
| Serveur d’API        | L’API REST, les événements en direct, les e-mails et les tâches de fond                        |
| Application web      | Les pages que vos membres ouvrent                                                              |
| PostgreSQL           | Les données                                                                                    |
| Stockage de fichiers | Les fichiers envoyés : compatible S3, Azure Blob Storage ou un dossier local                   |
| SFU                  | Relaie l’audio et la vidéo des appels ; intégré au serveur d’API sur les petites installations |
| Serveur TURN         | Facultatif : les appels depuis des réseaux au pare-feu strict                                  |

## Déployer, étape par étape

1. [Déployez le serveur](../deploy/docker-compose/) avec Docker Compose, sur une machine Linux.
2. [Déployez l’application web](../deploy/web-app/), avec ses domaines et ses certificats.
3. Pour davantage d’appels, [faites tourner le SFU à part](../../instance/add-an-sfu/). Vous n’êtes pas sûr d’en avoir besoin ? Voyez [Choisir comment fonctionnent les appels](../../instance/how-calls-run/).
4. Si des membres n’arrivent pas à rejoindre les appels, [ajoutez un serveur TURN](../../instance/add-a-turn-server/).

Le serveur tourne ? Le reste se fait dans le navigateur : voyez [S’occuper d’une instance](../../instance/look-after-an-instance/).
