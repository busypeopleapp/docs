---
title: The pool of nodes
description: How SFUs and TURN servers are registered and watched, how the API chooses one for a call, and what happens when one is drained or lost.
sidebar: { order: 11 }
---

The SFUs and TURN servers of an instance are its **nodes**. The API keeps one row for each in the database, chooses among them, and speaks to them through [the control channel](../control-protocol/).

## Registration and keys

An instance admin registers a node before it starts. The API answers with the key of the node, which can't be read again:

- It is `bpn_`, then 32 random bytes in base64url. The database holds its SHA-256 only.
- It names the node: a node doesn't say which one it is, its key does.
- One key is for one process. With two, each connection closes the other (4409), and `key_conflict_at` tells it for 10 minutes.

| Field       | Rule                                                                                               |
| ----------- | -------------------------------------------------------------------------------------------------- |
| `kind`      | `sfu` or `turn`. Never changes                                                                     |
| `name`      | 1 to 128 characters, unique                                                                        |
| `url`       | SFU: its `wss://` or `ws://` address, for browsers. No user, no password, no fragment              |
| `turn_urls` | TURN server: 1 to 8 addresses                                                                      |
| `capacity`  | 1 to 100,000: devices for an SFU, relays for a TURN server. A weight to compare nodes, not a limit |
| `region`    | Up to 64 characters. For people only: the API doesn't use it to choose                             |
| `state`     | `active` or `draining`                                                                             |

Replacing a key makes a second one. The old one works until the new one is first used, then its connection closes with 4401. With `drop_old`, the old one stops at once.

`INIT_CALLS_NODES` registers nodes with keys made beforehand, when the instance is set up. See [the SFU](../../server/deploy/calls/#standalone-production-and-scaling).

**The embedded SFU** registers itself, under the name `embedded`. Its capacity is half of its UDP ports. It can't be changed or deleted through the API, and disappears once lost.

## State and health

Two things that don't depend on each other: the **state** is what an admin wants, the **health** is what the API sees.

```mermaid
stateDiagram-v2
  registered: registered
  [*] --> registered
  registered --> up: first connection
  up --> down: 30 s without a sign of life
  down --> up: connects again
  down --> lost: 5 min down
  lost --> up: connects again
```

| Health       | Means                                | New calls              | Calls in progress |
| ------------ | ------------------------------------ | ---------------------- | ----------------- |
| `registered` | Never connected                      | No                     | None              |
| `up`         | Gave a sign of life in the last 30 s | Yes                    | Go on             |
| `down`       | Silent for more than 30 s            | Only when no SFU is up | Go on             |
| `lost`       | Down for 5 min                       | No                     | Ended by the API  |

A draining node takes nothing new, whatever its health.

One API server checks all the nodes every 30 seconds. It counts the 5 minutes from the check that found the node down, so a node is lost about 6 minutes after its last sign of life.

**The absence of the API doesn't count.** When the previous check is more than 90 seconds old, the API itself was away, and no node could reach it. Nodes that are down then get their whole 5 minutes again. A long stop of the API ends no call.

## Choosing an SFU

The API chooses when it saves the call, in the same transaction:

1. The embedded SFU, if it's up.
2. Else, among the active SFUs that are up, the one with the lowest devices ÷ capacity. Among equals, the first registered.
3. Else, the active SFU that is down and was seen last: its channel may be cut while its media works.
4. Else, no SFU. `NoMediaServer` (503) if at least one is registered; a call without media if none is.

The devices are counted in the database, not taken from the last `load`, which can be 10 seconds old. When every SFU is full, the call still goes to the least loaded, and the API logs a warning.

A call never moves, and is never split between two SFUs. A call saved without an SFU gets one the next time someone joins.

### Then the TURN servers

They are chosen for each device, each time it starts, joins or renews: the two with the lowest relays ÷ capacity, among those active and up. Chance decides among equals, so that devices joining together spread out.

The `turn:` addresses of the setting `calls.ice_urls` are used only when no node can be. Its `stun:` addresses are always given.

## Draining without a race

Draining a node, then deleting it once it's empty, must never leave a call on it. A lock on the row of the node takes care of it:

```mermaid
sequenceDiagram
  participant C as Someone starts a call
  participant D as Database
  participant A as Admin drains the SFU
  C->>D: choose the SFU, FOR SHARE on its row
  A->>D: set draining, FOR UPDATE on the same row
  Note over A,D: waits
  C->>D: save the call, commit
  D-->>A: goes on
  Note over A: the call is already counted
```

Placements don't wait for one another. A change to the node waits for those in progress, and the placements that follow see the new state. A deletion counts the calls once it holds the lock.

A node is **in use** (`in_use`) while:

- an SFU has calls in progress;
- a TURN server is up with relays, or was drained less than a minute ago, as devices may still be opening relays with the addresses they just got.

Deleting a node in use is refused with `CallNodeInUse`, unless `force` is set, which ends its calls. Deleting a TURN server also rotates the TURN key, since that server knew it.

## Lost nodes

When an SFU is lost, the API ends its calls with the reason `empty`, as if everyone had left. People can start a new call, which goes to another SFU.

If the SFU was only cut from the API, it still carries the media. When it reconnects, the comparison finds that its calls have ended, and it closes their rooms.

## Comparing the rooms and the calls

An SFU says in `hello` which rooms and devices it has. The API compares them with its calls, and the API is right, except about who dropped:

| On the SFU        | In the database                          | Then                                                       |
| ----------------- | ---------------------------------------- | ---------------------------------------------------------- |
| A room            | The call has ended, or isn't on this SFU | `call_ended`: the room closes                              |
| A guest's device  | Not in the call                          | `device_removed`: it was taken out while the node was away |
| A member's device | Not in the call                          | Nothing: it may be joining right now                       |
| No such device    | A device in the call for over a minute   | Leaves the call, if it's still missing 30 seconds later    |

The last case is that of an SFU that restarted: its devices have 30 seconds to come back before they are taken out. The API asks again with `list_rooms` every 30 seconds until nothing is missing.

## The routes

For instance admins:

| Route                            | What it does                                               |
| -------------------------------- | ---------------------------------------------------------- |
| `GET /calls/nodes`               | Lists the nodes, with their health and load                |
| `POST /calls/nodes`              | Registers one. The only answer with its key                |
| `GET /calls/nodes/{id}`          | Reads one                                                  |
| `PATCH /calls/nodes/{id}`        | Changes it: name, addresses, region, capacity, state       |
| `POST /calls/nodes/{id}/key`     | Replaces its key. `drop_old` revokes the old one at once   |
| `DELETE /calls/nodes/{id}`       | Deletes it. `force` even when in use                       |
| `GET /calls/keys`                | The state of the room key and the TURN key, never a secret |
| `POST /calls/keys/{kind}/rotate` | Rotates `room` or `turn`. `drop_old` drops the others      |

| Error               | Status | When                                                                       |
| ------------------- | ------ | -------------------------------------------------------------------------- |
| `CallNodeInUse`     | 409    | Deleting a node in use, without `force`                                    |
| `CallNodeNameUsed`  | 409    | Another node has this name                                                 |
| `CallNodeEmbedded`  | 409    | Changing or deleting the embedded SFU                                      |
| `CallKeyRotating`   | 409    | Rotating a key while nodes still wait for the last one, without `drop_old` |
| `CallTurnSecretSet` | 409    | Rotating the TURN key while `calls.turn_secret` is set                     |

Every change is written in the admin log. In a terminal, `bp admin nodes` uses the same routes: see [Scale the calls servers](../../instance/scale-calls-servers/). The full reference is the [OpenAPI description](https://github.com/busypeopleapp/server/blob/main/pkg/api/openapi.yaml).

## Where to go next

- [Room tokens and TURN credentials](../room-tokens/)
- [Watch and fix the calls servers](../../instance/watch-calls-servers/)
- The code: [`internal/pkg/callnodes`](https://github.com/busypeopleapp/server/tree/main/internal/pkg/callnodes)
