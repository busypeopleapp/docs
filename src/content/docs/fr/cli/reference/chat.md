---
# Written by `pnpm commands` from the help of bp: don’t edit it.
title: 'bp chat'
description: 'Discuter en plein écran : mes discussions, leurs messages et leurs fils, en direct.'
editUrl: false
sidebar: { order: 17 }
translationOf: '1d16356fecc2'
---

Discuter en plein écran : mes discussions, leurs messages et leurs fils, en direct.

En plus court : `bp c`.

```sh
bp chat [options] [discussion]
```

Ouvre la discussion donnée, ou la dernière active : general, ch:general, bob@example.com, le numéro de la tâche d’un sujet, ou un identifiant. Entrée envoie, Tab complète un nom après @ ou va aux discussions, Échap va aux messages, où Entrée ouvre un fil, r répond, + réagit, e modifie, d supprime et p épingle. Pour les scripts, voir `bp messages`. Les messages des discussions privées (discussions directes, groupes, canaux privés) sont chiffrés de bout en bout : cette machine les lit et en envoie une fois qu’elle est un de mes appareils, voir `bp e2ee`.
