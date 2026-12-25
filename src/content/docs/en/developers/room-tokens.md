---
title: Room tokens and TURN credentials
description: How a device proves to an SFU and to a TURN server that it may use them, and how the keys behind these proofs rotate.
sidebar: { order: 12 }
---

A device in a call gets two proofs from the API: a **room token** for the SFU, and **credentials** for the TURN servers. Both are checked without asking the API, and both expire.

| Proof            | Made with                                     | The node holds  | So a node taken over                 |
| ---------------- | --------------------------------------------- | --------------- | ------------------------------------ |
| Room token       | An Ed25519 private key, that only the API has | The public key  | Can check tokens, never make one     |
| TURN credentials | A secret shared with the TURN servers         | The same secret | Can make some, until the key rotates |

## Room tokens

A token is `<claims>.<signature>`, both in base64url without padding. The claims are JSON:

| Claim                | What it says                                                             |
| -------------------- | ------------------------------------------------------------------------ |
| `node`               | The SFU it is for. Any other one refuses it                              |
| `kid`                | The id of the key that signed it                                         |
| `ws`, `chat`, `call` | The workspace, the chat and the call. No `chat` for the call of an event |
| `user`, `device`     | Who joins, and from which device                                         |
| `kind`               | An audio or a video call                                                 |
| `guest`              | A guest, without an account                                              |
| `iat`                | Guests only: when it was signed, in milliseconds                         |
| `max`                | The most people in the call, if the workspace has a limit                |
| `ends`               | When the workspace runs out of call hours, if it has a limit             |
| `exp`                | When it expires                                                          |

It lasts **1 hour**, and **10 minutes** for a guest. The web app gets another one 2 minutes before the end, by joining again on the API, and gives it to the SFU without leaving the room.

The SFU refuses a token when:

- the signature isn't from a key it holds;
- `node` is another SFU, which makes a token stolen on one useless on the others;
- it has expired;
- its call has ended, even if the token hasn't expired;
- it's a guest's, signed before that guest was removed. `iat` serves for that.

> [!NOTE]
> The SFU and the API must agree on the time. The node compares the clocks when it connects, and logs a warning over 5 seconds of difference.

## TURN credentials

They follow the usual convention for TURN servers, "TURN REST API", which other servers such as coturn understand:

| Field      | Value                                                  |
| ---------- | ------------------------------------------------------ |
| `username` | `<expiry>:<user>:<key id>`, the expiry in Unix seconds |
| `password` | HMAC-SHA1 of the username with the secret, in base64   |

With a secret of your own in `calls.turn_secret`, there is no key id: `<expiry>:<user>`. This is for TURN servers that aren't nodes.

A relay that is already open can be refreshed up to 12 hours after its credentials expired, the length of the longest call: browsers can't change the credentials of an open relay.

## Where the keys are

The API makes the keys by itself, and stores them in the database, encrypted with `SETTINGS_KEY`. Nodes get theirs through the control channel, and keep them in memory only. No screen, route or command shows a secret.

## A rotation, step by step

Each key rotates every 90 days, or when an admin asks. Nobody is cut:

```mermaid
sequenceDiagram
  participant A as API
  participant N as Nodes
  A->>A: make the new key
  A->>N: configuration: new key, previous key
  Note over A: a node gets tokens signed with the key it acknowledged
  N-->>A: ack, one node after the other
  Note over A: every node has it
  Note over A,N: the previous key works 1 more hour
  A->>A: delete the previous key
  A->>N: configuration: new key only
```

1. **The new key is sent** to every connected node, with the previous one.
2. **Each SFU changes at its own pace.** The API signs with the newest key that this SFU acknowledged, so an SFU never gets a token it can't check. TURN credentials serve for two servers at once: they change when every TURN server in service has the new key.
3. **The wait ends** when all the nodes that are up or down have it. Those that are lost or never connected don't count: they get the keys when they connect. Until then, the key is **rotating**, and another rotation is refused with `CallKeyRotating`.
4. **The previous key works one more hour**, as long as the tokens it signed, then it's deleted. A previous TURN key is kept 12 hours in all, only to refresh the relays already open: `opens_until` tells the server when it stops opening new ones.

While `calls.turn_secret` is set, it is the only TURN key, and it never rotates by itself.

## Dropping a leaked key

A normal rotation keeps the previous key alive for an hour at least. After a leak, rotate with `drop_old`: all the previous keys are deleted at once.

| Key      | What stops                                                                                         | What people see                                                                            |
| -------- | -------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------ |
| Room key | Each SFU closes the sessions opened with the old keys (4401), and keeps their place for 10 seconds | A short cut: the app gets a new token and comes back by itself                             |
| TURN key | The relays opened with the old keys can't be refreshed any more, and end within 10 minutes         | Those who need a relay lose the media: they must find another path, or join the call again |

A node that isn't connected drops the old keys when it comes back.

What to rotate depends on what leaked:

| What leaked                       | What to do                                                                                        |
| --------------------------------- | ------------------------------------------------------------------------------------------------- |
| The key of a node                 | Replace it, revoking the old one at once                                                          |
| A TURN server was taken over      | Delete the node, then rotate the TURN key with `drop_old`: the deletion alone rotates it normally |
| An SFU was taken over             | Delete the node. It only held public keys: the room key can stay                                  |
| The database, with `SETTINGS_KEY` | Rotate both keys with `drop_old`, and change every other secret of the instance                   |

[Watch and fix the calls servers](../../instance/watch-calls-servers/) shows where to click.

## Where to go next

- [How calls work](../how-calls-work/)
- [The browser protocol](../../server/deploy/calls/#connecting), where the token is used
- The code: [`internal/pkg/roomtoken`](https://github.com/busypeopleapp/server/tree/main/internal/pkg/roomtoken)
