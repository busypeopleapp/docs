---
title: How calls work
description: The parts of a call, its life from start to end, what is encrypted and where, and what happens when a part fails.
sidebar: { order: 9 }
---

A call goes through three kinds of servers. The API server decides, the SFU carries the media, and a TURN server relays it for the devices that can't reach the SFU.

```mermaid
flowchart LR
  B[Browser] -->|HTTPS| API[API servers]
  B -->|signaling and media| SFU
  B -.->|relayed media| TURN
  TURN -.-> SFU
  SFU ==>|control channel| API
  TURN ==>|control channel| API
  API --> DB[(Database, cache, broker)]
```

| Part        | What it does                                                                                                  | What it knows                                      |
| ----------- | ------------------------------------------------------------------------------------------------------------- | -------------------------------------------------- |
| API server  | Starts and ends calls, rings, chooses the servers, signs the tokens. The source of truth for who is in a call | Everything                                         |
| SFU         | One room per call: takes each device's tracks, and forwards them to the others. It stores nothing             | Its own rooms, and public keys to check the tokens |
| TURN server | Relays packets between a device and the SFU. It stores nothing                                                | The keys of the TURN credentials                   |
| Browser     | One signaling socket and two peer connections per call: one to publish, one to subscribe                      | What the API gave it for this call                 |

SFUs and TURN servers are called **nodes**. The arrows of the control channel start from them: a node calls the API, never the reverse. See [The control protocol](../control-protocol/).

## The life of a call

```mermaid
sequenceDiagram
  participant B as Browser
  participant A as API
  participant S as SFU
  B->>A: start or join the call
  A->>A: use the SFU of the call, or choose one and save it
  A->>A: sign a token for that SFU
  A-->>B: SFU address and token, ICE servers
  B->>S: WebSocket, then join with the token
  S->>S: check the signature, the node, the expiry
  S-->>B: joined, with those already there
  S->>A: room_opened, for the first device
  B->>S: publish_offer
  S-->>B: publish_answer
  S->>B: subscribe_offer, once others publish
  B-->>S: subscribe_answer
  Note over B,S: media, both ways
  B->>S: leave
  B->>A: leave
  A->>S: call_ended, after the last device
```

1. **Start or join.** `POST /chats/{id}/calls` starts a call, and `POST /chats/{id}/calls/{call_id}/join` joins it. Calls of events and guests have their own routes, with the same answer.
2. **Placement.** The API chooses an SFU when it saves the call. The call keeps it until its end. See [The pool of nodes](../calls-nodes/#choosing-an-sfu).
3. **Access.** The answer has `sfu` (`url`, `token`, `expires_at`) and `ice_servers`: the STUN servers, and up to two TURN servers with their credentials. See [Room tokens and TURN credentials](../room-tokens/).
4. **Signaling.** The browser opens a WebSocket to the SFU, and joins with the token. This protocol, `busypeople-sfu.v1`, is described with [the SFU](../../server/deploy/calls/#connecting): its [frames](../../server/deploy/calls/#frames), its [close codes](../../server/deploy/calls/#close-codes) and its [media](../../server/deploy/calls/#media).
5. **Media.** Opus for the sound, VP8 or H.264 for the picture, in three sizes: each viewer gets the one it asks for. The SFU forwards packets, and never transcodes them.
6. **Staying in.** The token lasts an hour, 10 minutes for a guest. The client joins again on the API to get a new one, and sends it to the SFU with `refresh`.
7. **End.** The call ends when the last device leaves, when someone ends it for everyone, when the workspace has used up its call hours, or after 12 hours. The API tells the SFU, which closes the room with the code 4410 and the reason.

Without any SFU registered, the answer has no `sfu`: the call exists, without media. With some registered and none able to take it, the API answers 503 with the type `NoMediaServer`.

## What is encrypted, and where

| Path                  | Encryption                                   | Who can read the media  |
| --------------------- | -------------------------------------------- | ----------------------- |
| Browser to SFU        | DTLS-SRTP                                    | The browser and the SFU |
| Through a TURN server | The same, end to end between browser and SFU | Not the TURN server     |
| Signaling             | TLS, at the proxy in front of the SFU        | The browser and the SFU |
| Control channel       | TLS                                          | It carries no media     |

> [!IMPORTANT]
> Calls are not end-to-end encrypted. **The SFU sees the media in clear, those of private chats included.** The messages of private chats are encrypted end to end; their calls aren't. Whoever controls an SFU can see and hear the calls it carries, so run it with the same care as the server.

What each server could do in the wrong hands:

| Taken over    | Can                                             | Can't                                                            |
| ------------- | ----------------------------------------------- | ---------------------------------------------------------------- |
| An SFU        | See, hear and end the calls it carries          | Make tokens, act on the calls of another node, read the database |
| A TURN server | Make TURN credentials, until the key is rotated | Read media, enter a call                                         |

## When something fails

Calls in progress don't depend on the API server:

| What happens                         | Effect                                                                                                        |
| ------------------------------------ | ------------------------------------------------------------------------------------------------------------- |
| The API restarts                     | Calls go on. The nodes connect to it again, or to another instance                                            |
| A device loses its connection        | Its place is kept for 10 seconds. After that, the SFU tells the API, which takes it out of the call           |
| The control channel is cut           | Calls go on. What happened meanwhile is told and compared at the next connection                              |
| It stays cut for more than 5 minutes | The API ends the calls of that SFU, which closes their rooms when it reconnects                               |
| An SFU restarts                      | Its media stops. Devices that don't come back are taken out of their call                                     |
| An SFU starts while the API is away  | It answers 503 to every join until the API gives it a configuration                                           |
| A TURN server stops                  | Only the devices it relays lose their media, until they find another path, such as the second server they got |

The embedded SFU is the exception: it runs inside the API server, so a restart of one is a restart of the other.

## Where to go next

- [The control protocol](../control-protocol/), between the nodes and the API
- [The pool of nodes](../calls-nodes/): registration, health, placement
- [Room tokens and TURN credentials](../room-tokens/)
- To run these servers: [Choose how calls run](../../instance/how-calls-run/)
