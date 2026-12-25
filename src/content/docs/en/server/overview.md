---
title: How the server works
description: The parts of a BusyPeople instance, and the order to deploy them in.
---

An instance is made of a few parts, that you can run on a single Linux host:

```mermaid
flowchart LR
  B[Browser] -->|https| P[Front proxy]
  P --> W[Web app]
  P --> S[API server]
  S --> D[(PostgreSQL)]
  S --> C[(Cache)]
  S --> Q[Message broker]
  S --> F[(File storage)]
  B <-->|audio and video| M[SFU, media server of calls]
  B <-.->|when a firewall blocks the SFU| T[TURN server]
  T <-.-> M
  M -->|control channel| S
  T -->|control channel| S
```

| Part         | Role                                                                       |
| ------------ | -------------------------------------------------------------------------- |
| API server   | The REST API, live events, emails and background jobs                      |
| Web app      | The pages your members open                                                |
| PostgreSQL   | The data                                                                   |
| File storage | The uploaded files: S3-compatible, Azure Blob Storage or a local folder    |
| SFU          | Relays the audio and video of calls; inside the API server on small setups |
| TURN server  | Optional: calls from behind strict firewalls                               |

## Deploy, step by step

1. [Deploy the server](../deploy/docker-compose/) with Docker Compose, on a Linux host.
2. [Deploy the web app](../deploy/web-app/), with its domains and certificates.
3. For more calls, [run the SFU on its own](../../instance/add-an-sfu/). Not sure you need it? See [Choose how calls run](../../instance/how-calls-run/).
4. If some members can't join calls, [add a TURN server](../../instance/add-a-turn-server/).

The server runs? The rest is done in the browser: see [Look after an instance](../../instance/look-after-an-instance/).
