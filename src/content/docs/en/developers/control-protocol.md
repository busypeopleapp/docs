---
title: The control protocol
description: busypeople-control.v1, the connection that each SFU and TURN server opens to the API - messages, delivery, reconnection and close codes.
sidebar: { order: 10 }
---

Each SFU and TURN server (a **node**) keeps one WebSocket open to the API: the **control channel**. The node gets its configuration there, and tells what happens in its calls.

This page describes version 1, `busypeople-control.v1`. It's internal to an instance: run nodes in the version of the server.

## Why the node dials out

- **Nothing to open.** A node has no control port to protect, and works behind a NAT.
- **Nothing to share.** A node needs two values: the public address of the API and its own key. It has no access to the database, the cache or the broker, and never sees the key that encrypts the settings.
- **Nothing to update by hand.** Keys, STUN addresses and metrics settings come through the channel, and so do their changes.

The embedded SFU speaks the same protocol, over a connection inside the process.

## The connection

| Item           | Value                                                                               |
| -------------- | ----------------------------------------------------------------------------------- |
| Address        | `/sfu/control` under the public address of the API, for SFUs and TURN servers alike |
| Subprotocol    | `busypeople-control.v1`                                                             |
| Authentication | `Authorization: Bearer <node key>` on the upgrade                                   |
| Frames         | JSON text, 1 MiB at most                                                            |
| Heartbeat      | A WebSocket ping every 10 s from both ends. Closed after 30 s of silence            |
| First message  | `hello` within 10 s, answered by `welcome` within 30 s                              |

Before the upgrade, the API can answer:

| Status | When                                                     |
| ------ | -------------------------------------------------------- |
| 400    | Not a WebSocket, or no `busypeople-control.` subprotocol |
| 401    | The key is unknown, or was revoked                       |
| 429    | More than 30 attempts in a minute from this IP address   |
| 503    | The API couldn't check the key: try again                |

## Connecting

```mermaid
sequenceDiagram
  participant N as SFU
  participant A as API instance
  participant D as Database
  participant R as Broker
  N->>A: upgrade, with the key of the node
  A->>D: find the node
  A-->>N: 101
  N->>A: hello, with its rooms and their devices
  A->>D: save the session, which replaces any other
  A->>R: subscribe to the workspaces of these rooms
  Note over A: the events of the broker wait from here
  A->>D: compare the rooms with the calls
  A->>N: welcome, with the configuration and what changed
  A->>N: the events that waited
  N->>A: load, then the events not acknowledged yet
  A-->>N: ack
```

The API subscribes **before** it compares. An event that comes in between waits, so nothing is lost.

`welcome` carries the calls that ended and the devices of guests that left while the node was away. The node applies the configuration first, then the rest. See [Comparing the rooms and the calls](../calls-nodes/#comparing-the-rooms-and-the-calls).

A connection that never says `hello` replaces nobody: the session is saved at `hello`, not at the upgrade.

## Messages

Every message has the same envelope. `id` is a UUIDv7, and an `ack` carries the id of the message it acknowledges:

```json
{
    "id": "<uuid>",
    "type": "room_opened",
    "data": { "workspace": "<uuid>", "call": "<uuid>" }
}
```

```json
{ "id": "<the same uuid>", "type": "ack" }
```

### From the node to the API

| Type            | Sent by | Data                                                                           | What the API does                                                   |
| --------------- | ------- | ------------------------------------------------------------------------------ | ------------------------------------------------------------------- |
| `hello`         | All     | `version`, `boot_id`, `started_at`, `clock`, `public_ips`, `rooms`             | Compares the rooms, then answers `welcome`                          |
| `load`          | All     | `rooms` and `devices`, or `relays`; `bandwidth_out` in bit/s; `cpu` in percent | Saves it. It's the sign of life of the node, every 10 s             |
| `room_opened`   | SFU     | `workspace`, `call`                                                            | Listens to that workspace. Answers `call_ended` if the call is over |
| `room_closed`   | SFU     | `workspace`, `call`                                                            | Stops listening, after the last room of the workspace               |
| `device_left`   | SFU     | `workspace`, `chat`, `call`, `user`, `device`, `guest`                         | Takes the device out of the call                                    |
| `quota_reached` | SFU     | `workspace`, `chat`, `call`                                                    | Ends the call: the workspace has no call hours left                 |
| `rooms`         | SFU     | `rooms`                                                                        | Compares again. The answer to `list_rooms`                          |

`device_left` is only for a device that dropped and didn't come back within 10 seconds. One that leaves properly tells the API itself. `chat` is absent for the call of a calendar event.

### From the API to the node

| Type             | Sent to | Data                                                | What the node does                                                |
| ---------------- | ------- | --------------------------------------------------- | ----------------------------------------------------------------- |
| `welcome`        | All     | `config`, `ended_calls`, `removed_devices`, `clock` | Applies it, then sends its load and its waiting events            |
| `config`         | All     | The whole configuration                             | Replaces the one it has                                           |
| `call_ended`     | SFU     | `call`, `reason`                                    | Closes the room (4410), and refuses its tokens                    |
| `guest_removed`  | SFU     | `call`, `guest`, `issued_before`                    | Closes the sessions of the guest (4403), and refuses older tokens |
| `device_removed` | SFU     | `call`, `guest`, `device`, `issued_before`          | The same for one device (4401)                                    |
| `list_rooms`     | SFU     | None                                                | Answers `rooms`                                                   |

`issued_before` is a Unix time in milliseconds, on the clock of the API: a guest invited again gets a newer token, which works.

There is no message to drain a node. Draining only changes where the API places new calls.

A node ignores a type it doesn't know, with a warning, since the API may be newer. The API is stricter: an unknown message closes the connection with 4400, and so does one that isn't `load` or `ack` from a TURN server after `hello`.

### The configuration

It is always sent whole. For an SFU:

```json
{
    "node": "<uuid>",
    "state": "active",
    "url": "wss://sfu-1.calls.example.com",
    "room_keys": [{ "id": "<key id>", "public": "<base64>" }],
    "stun_urls": ["stun:turn-1.example.com:3478"],
    "metrics": { "enabled": false }
}
```

A TURN server gets `turn_keys` in place of `url`, `room_keys` and `stun_urls`. In both lists, the current key comes first. The API sends the configuration again when a node, a key or a setting it's made of changes, and checks it every minute in case an announcement got lost.

## Delivery

The two directions don't work the same way.

**From the node.** It keeps `room_opened`, `room_closed`, `device_left` and `quota_reached` until they are acknowledged, and sends them again, in order, after a reconnection.

- The API acknowledges `device_left` and `quota_reached` once they are saved in its outbox. If that fails, it closes with 1011, without acknowledging, and the node sends them again.
- The node keeps 4,096 events, then drops the oldest. The next comparison of the rooms makes up for them.
- A `device_left` still waiting is dropped when the device comes back. A long cut can't remove someone who is in the call.
- `load` is never kept: the next one is better.

**From the API.** Nothing is sent again. The node acknowledges, which tells the API how long it took, and which key the node holds. After a cut, the comparison of the rooms replaces what was missed. It works even when the node comes back to another API instance, which knows nothing of the first connection.

A message can arrive twice: handling it twice has the same effect as once.

## Reconnecting

| How the connection ended                         | When the node tries again                             |
| ------------------------------------------------ | ----------------------------------------------------- |
| 1001: the API instance stops                     | Within a second                                       |
| Any other failure                                | After 0.5 s, then twice as long each time, up to 30 s |
| 401, 4401, 4409, 4426: an administrator must act | After a minute                                        |

The delays are random in part, so that all the nodes don't come back together. A connection that lasted 30 s brings the delay back to 0.5 s.

### Close codes

| Code | Meaning                                                  |
| ---- | -------------------------------------------------------- |
| 1000 | The node stops                                           |
| 1001 | The API instance stops: connect to another               |
| 1011 | The API failed, for example to save an event: try again  |
| 4400 | A message is invalid, or out of order                    |
| 4401 | The key of the node was revoked, or the node was deleted |
| 4409 | Another process connected with the same key              |
| 4426 | The API doesn't speak this version of the protocol       |

## Several API instances

A node is connected to one instance, any of them. At `hello`, the instance writes the session on the row of the node. When a node connects elsewhere, the first instance sees at the next `load`, 10 seconds later at most, that it was replaced, and closes with 4409.

`boot_id` names the process. A node that reconnects keeps the same one, and a restarted one has a new one. When a process that was replaced comes back, two of them share the key, and the API reports it as `key_conflict_at`.

## Metrics

On each node:

| Metric                                  | Type    | What it tells                            |
| --------------------------------------- | ------- | ---------------------------------------- |
| `bp_callcontrol_channel_connected`      | gauge   | 1 while connected to the API             |
| `bp_callcontrol_channel_events_waiting` | gauge   | Events not acknowledged yet              |
| `bp_callcontrol_channel_resent_total`   | counter | Events sent again after a reconnection   |
| `bp_callcontrol_channel_dropped_total`  | counter | Events dropped, as too many were waiting |

On each API server:

| Metric                                   | Type      | What it tells                                                     |
| ---------------------------------------- | --------- | ----------------------------------------------------------------- |
| `bp_callnodes_control_nodes`             | gauge     | Nodes connected to this instance, by `kind`                       |
| `bp_callnodes_control_messages_total`    | counter   | Messages, by `direction` and `type`                               |
| `bp_callnodes_control_ack_seconds`       | histogram | Time until a node acknowledges, by `type`                         |
| `bp_callnodes_control_resyncs_total`     | counter   | Connections of SFUs whose rooms were compared                     |
| `bp_callnodes_control_differences_total` | counter   | Differences fixed: `call_ended`, `guest_removed` or `device_left` |

## Where to go next

- [The pool of nodes](../calls-nodes/)
- [Room tokens and TURN credentials](../room-tokens/)
- The code: [`callcontrol`](https://github.com/busypeopleapp/server/tree/main/internal/pkg/callcontrol), and the API's end in [`callnodes`](https://github.com/busypeopleapp/server/tree/main/internal/pkg/callnodes)
