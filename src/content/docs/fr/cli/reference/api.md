---
# Written by `pnpm commands` from the help of bp: don’t edit it.
title: 'bp api'
description: 'Appeler n’importe quelle route de l’API.'
editUrl: false
sidebar: { order: 35 }
translationOf: '326d0ff221ab'
---

Appeler n’importe quelle route de l’API.

Appelle une route de l’API avec votre session, et affiche la réponse : du JSON indenté, en couleurs dans un terminal. `bp api workspace` utilise la session de l’espace de travail (`--workspace`, sinon l’espace courant), `bp api admin` la session de l’administration d’une instance (`bp auth instance`).

```sh
bp api ws GET /projects
bp api ws POST /projects -f name=Website -f private:=true
bp api ws PATCH /tasks/01J... -d @task.json
bp api ws POST /projects -e
bp api ws GET /projects --paginate --jq '.list[].name'
bp api adm GET /settings -v
```

Le code de sortie suit le statut de la réponse : 3 pour 401, 4 pour 404, 5 pour 403...

| Commande                                | Rôle                                                                               |
| --------------------------------------- | ---------------------------------------------------------------------------------- |
| [`bp api workspace`](#bp-api-workspace) | Appelle une route avec la session de l’espace de travail                           |
| [`bp api admin`](#bp-api-admin)         | Appelle une route avec la session de l’administration d’une instance               |
| [`bp api routes`](#bp-api-routes)       | Lister les routes de l’API, avec qui peut les appeler                              |
| [`bp api describe`](#bp-api-describe)   | Afficher une route : qui peut l’appeler, ses paramètres, son corps et ses réponses |

## bp api workspace

Appelle une route avec la session de l’espace de travail.

En plus court : `bp api ws`.

```sh
bp api workspace [options] [méthode] <chemin>
```

La méthode est GET, ou POST quand un corps est donné ; le chemin commence par / et peut contenir une requête (/tasks?status=done).

Le corps est `-d` (du JSON tel quel, @fichier pour lire un fichier, - pour lire l’entrée standard), ou des champs donnés avec `-f` : clé=valeur est un texte, clé:=valeur une valeur JSON (nombre, true, null, tableau, objet), et une clé avec des points (user.name=Ana) construit des objets imbriqués. Les champs `-f` ne vont pas avec GET ou HEAD : utilisez `-Q` pour la requête.

`-e` ouvre l’éditeur (la préférence editor, `$VISUAL` ou `$EDITOR`) sur un modèle du corps de la route : chaque champ avec sa description, son type et ses limites, les obligatoires remplis, les autres en commentaire. Les commentaires et les virgules finales sont permis. bp vérifie le corps selon le schéma de la route avant de l’envoyer, et rouvre l’éditeur avec ce qui ne va pas en haut tant qu’il n’est pas bon ; un fichier vide n’envoie rien.

| Option                    | Rôle                                                                       |
| ------------------------- | -------------------------------------------------------------------------- |
| `--data, -d <corps>`      | corps de la requête : JSON, @fichier, ou - pour l’entrée standard          |
| `--editor, -e`            | écrit le corps dans l’éditeur, à partir d’un modèle des champs de la route |
| `--field, -f <champ>`     | champ du corps : clé=texte ou clé:=JSON, répétable                         |
| `--query, -Q <paramètre>` | paramètre de requête : clé=valeur, répétable                               |
| `--header, -H <en-tête>`  | en-tête de la requête : "Clé: valeur", répétable                           |
| `--paginate`              | suit les pages d’une liste et les fusionne en un seul {"list": \[...\]}    |
| `--raw`                   | affiche la réponse telle que le serveur l’a envoyée                        |
| `--output, -o <fichier>`  | écrit la réponse dans un fichier à la place                                |

## bp api admin

Appelle une route avec la session de l’administration d’une instance.

En plus court : `bp api adm`.

```sh
bp api admin [options] [méthode] <chemin>
```

La méthode est GET, ou POST quand un corps est donné ; le chemin commence par / et peut contenir une requête (/tasks?status=done).

Le corps est `-d` (du JSON tel quel, @fichier pour lire un fichier, - pour lire l’entrée standard), ou des champs donnés avec `-f` : clé=valeur est un texte, clé:=valeur une valeur JSON (nombre, true, null, tableau, objet), et une clé avec des points (user.name=Ana) construit des objets imbriqués. Les champs `-f` ne vont pas avec GET ou HEAD : utilisez `-Q` pour la requête.

`-e` ouvre l’éditeur (la préférence editor, `$VISUAL` ou `$EDITOR`) sur un modèle du corps de la route : chaque champ avec sa description, son type et ses limites, les obligatoires remplis, les autres en commentaire. Les commentaires et les virgules finales sont permis. bp vérifie le corps selon le schéma de la route avant de l’envoyer, et rouvre l’éditeur avec ce qui ne va pas en haut tant qu’il n’est pas bon ; un fichier vide n’envoie rien.

| Option                    | Rôle                                                                       |
| ------------------------- | -------------------------------------------------------------------------- |
| `--data, -d <corps>`      | corps de la requête : JSON, @fichier, ou - pour l’entrée standard          |
| `--editor, -e`            | écrit le corps dans l’éditeur, à partir d’un modèle des champs de la route |
| `--field, -f <champ>`     | champ du corps : clé=texte ou clé:=JSON, répétable                         |
| `--query, -Q <paramètre>` | paramètre de requête : clé=valeur, répétable                               |
| `--header, -H <en-tête>`  | en-tête de la requête : "Clé: valeur", répétable                           |
| `--paginate`              | suit les pages d’une liste et les fusionne en un seul {"list": \[...\]}    |
| `--raw`                   | affiche la réponse telle que le serveur l’a envoyée                        |
| `--output, -o <fichier>`  | écrit la réponse dans un fichier à la place                                |

## bp api routes

Lister les routes de l’API, avec qui peut les appeler.

En plus court : `bp api ls`.

```sh
bp api routes [options] [filtre...]
```

Liste les routes de l’API que ce bp connaît : méthode, chemin, qui peut les appeler et ce qu’elles font. Les mots donnés les filtrent : chacun doit figurer dans la méthode, le chemin ou le résumé (`bp api routes` post projects).

| Option        | Rôle                                           |
| ------------- | ---------------------------------------------- |
| `--tag <tag>` | seulement les routes de ce tag, comme projects |

## bp api describe

Afficher une route : qui peut l’appeler, ses paramètres, son corps et ses réponses.

En plus court : `bp api desc`.

```sh
bp api describe [options] <méthode> <chemin>
```
