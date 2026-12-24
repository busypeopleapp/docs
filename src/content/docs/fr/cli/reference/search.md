---
# Written by `pnpm commands` from the help of bp: don’t edit it.
title: 'bp search'
description: 'Chercher dans les tâches, les pages et les messages à la fois.'
editUrl: false
sidebar: { order: 7 }
translationOf: '9b26df8e07c5'
---

Chercher dans les tâches, les pages et les messages à la fois.

En plus court : `bp s`.

```sh
bp search [options] <mots...>
```

Trouve ce qui contient des mots commençant par chaque mot donné, sans tenir compte de la casse ni des accents : tâches (titre et description, ou #123), pages (nom et texte) et messages des canaux et sujets que je peux lire (les discussions privées ne sont jamais cherchées). `--limit` s’applique à chaque type. En mode interactif, la recherche se fait pendant la frappe : les flèches parcourent les résultats, Entrée en ouvre un, Échap quitte.

| Option                 | Rôle                                                      |
| ---------------------- | --------------------------------------------------------- |
| `--in <types>`         | les types à chercher : tasks, docs, messages (tous sans)  |
| `--open`               | seulement les tâches ouvertes                             |
| `--limit, -L <nombre>` | affiche au plus ce nombre d’éléments (par défaut : 30)    |
| `--all`                | affiche tous les éléments, en récupérant toutes les pages |
