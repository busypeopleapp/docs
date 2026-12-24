---
# Written by `pnpm commands` from the help of bp: don’t edit it.
title: 'bp open'
description: 'Ouvrir une tâche, une page, un projet, une discussion ou un événement dans le navigateur.'
editUrl: false
sidebar: { order: 8 }
translationOf: '93fa088912c5'
---

Ouvrir une tâche, une page, un projet, une discussion ou un événement dans le navigateur.

En plus court : `bp o`.

```sh
bp open [options] [<ref>]
```

Ouvre la page de l’application web de ce que ref désigne : un numéro de tâche (#124), le slug d’un projet ou d’un groupe de projets, un canal, un membre pour votre discussion directe (@ et son e-mail, son nom complet ou son pseudo, comme dans les mentions ; un e-mail ou me seul aussi), ou l’id d’une page, d’un événement ou d’une discussion. Un nom seul est cherché comme projet, puis comme groupe de projets, puis comme canal ; p:, pg: et ch: en précisent le type (ch:general, ou '#general' entre guillemets, car # commence un commentaire dans les shells). Sans ref, l’accueil de l’espace de travail. Avec `--no-browser`, ou quand aucun navigateur ne s’ouvre, affiche le lien.

| Option         | Rôle                                 |
| -------------- | ------------------------------------ |
| `--no-browser` | Afficher le lien plutôt que l’ouvrir |
