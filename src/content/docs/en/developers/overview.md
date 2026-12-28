---
title: Extend BusyPeople
description: The ways to connect your code to BusyPeople, and to contribute.
sidebar: { order: 1 }
---

| You want to                                          | Use                                                                                                                                                        |
| ---------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Write a bot, react to what happens in a workspace    | [Integrations and bots](../integrations/)                                                                                                                  |
| Let an AI app work in a workspace                    | [The MCP server](../mcp/)                                                                                                                                  |
| Write a client in Go                                 | The clients of [the REST API](../go-api-client/), [live events](../go-realtime-client/) and [encrypted chats](../go-e2ee-client/)                          |
| Know what happens in a call, and between its servers | [How calls work](../how-calls-work/), [the control protocol](../control-protocol/), [the pool of nodes](../calls-nodes/) and [the tokens](../room-tokens/) |
| Sell workspaces of your instance                     | [Your own SaaS](../sell-workspaces/)                                                                                                                       |

To see how BusyPeople itself is built, with its code, read [our technical blog](https://blog.busypeople.app/en/). It has an article on [our video call server](https://blog.busypeople.app/en/our-own-sfu-with-pion/), and one on [the OpenAPI document of the REST API](https://blog.busypeople.app/en/openapi-from-the-routes/).

## Contribute

The code is on [GitHub](https://github.com/busypeopleapp). Each repository explains how to set it up and how a change gets merged:

- [server](https://github.com/busypeopleapp/server/blob/main/CONTRIBUTING.md), in Go;
- [web](https://github.com/busypeopleapp/web/blob/main/CONTRIBUTING.md), in TypeScript and React.
