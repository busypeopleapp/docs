---
# Written by `pnpm commands` from the help of bp: don’t edit it.
title: 'bp files'
description: 'Lister, envoyer et télécharger les fichiers de l’espace de travail.'
editUrl: false
sidebar: { order: 11 }
translationOf: 'bd8febdc1de0'
---

Lister, envoyer et télécharger les fichiers de l’espace de travail.

En plus court : `bp f`.

```sh
bp files [options] [commande [options de la commande]]
```

Les fichiers envoyés dans l’espace et ceux que montrent ses pages ; ceux d’une discussion se listent avec `--chat`. En mode interactif, une vue : Entrée affiche un fichier, w le télécharge dans le dossier courant, o l’ouvre sur cet ordinateur, d le supprime.

| Option                 | Rôle                                                                                          |
| ---------------------- | --------------------------------------------------------------------------------------------- |
| `--name <texte>`       | seulement les fichiers dont le nom contient ce texte                                          |
| `--type, -t <type>`    | seulement les fichiers de ce type : image, video, audio, text, pdf, ou un type de média       |
| `--page <page>`        | seulement les fichiers que cette page affiche, dans son ordre                                 |
| `--chat <discussion>`  | seulement les fichiers joints aux derniers messages de cette discussion ; à tous avec `--all` |
| `--pending`            | plutôt les fichiers dont le contenu n’a jamais été envoyé                                     |
| `--limit, -L <nombre>` | affiche au plus ce nombre d’éléments (par défaut : 30)                                        |
| `--all`                | affiche tous les éléments, en récupérant toutes les pages                                     |
| `--sort <champ>`       | trie selon ce champ : created                                                                 |
| `--desc`               | trie dans l’ordre décroissant                                                                 |

| Commande                                  | Rôle                                           |
| ----------------------------------------- | ---------------------------------------------- |
| [`bp files list`](#bp-files-list)         | Lister les fichiers, les plus récents d’abord  |
| [`bp files show`](#bp-files-show)         | Afficher un fichier, avec l’aperçu d’une image |
| [`bp files upload`](#bp-files-upload)     | Envoyer des fichiers dans l’espace de travail  |
| [`bp files download`](#bp-files-download) | Télécharger des fichiers                       |
| [`bp files delete`](#bp-files-delete)     | Supprimer définitivement des fichiers          |

## bp files list

Lister les fichiers, les plus récents d’abord.

En plus court : `bp files ls`.

```sh
bp files list [options]
```

Les fichiers envoyés dans l’espace et ceux que montrent ses pages ; ceux d’une discussion se listent avec `--chat`. En mode interactif, une vue : Entrée affiche un fichier, w le télécharge dans le dossier courant, o l’ouvre sur cet ordinateur, d le supprime.

| Option                 | Rôle                                                                                          |
| ---------------------- | --------------------------------------------------------------------------------------------- |
| `--name <texte>`       | seulement les fichiers dont le nom contient ce texte                                          |
| `--type, -t <type>`    | seulement les fichiers de ce type : image, video, audio, text, pdf, ou un type de média       |
| `--page <page>`        | seulement les fichiers que cette page affiche, dans son ordre                                 |
| `--chat <discussion>`  | seulement les fichiers joints aux derniers messages de cette discussion ; à tous avec `--all` |
| `--pending`            | plutôt les fichiers dont le contenu n’a jamais été envoyé                                     |
| `--limit, -L <nombre>` | affiche au plus ce nombre d’éléments (par défaut : 30)                                        |
| `--all`                | affiche tous les éléments, en récupérant toutes les pages                                     |
| `--sort <champ>`       | trie selon ce champ : created                                                                 |
| `--desc`               | trie dans l’ordre décroissant                                                                 |

## bp files show

Afficher un fichier, avec l’aperçu d’une image.

```sh
bp files show [options] <fichier>
```

Un fichier se désigne par son id, son nom s’il est le seul à le porter, ou son lien dans le Markdown d’une page. `--open` le télécharge dans le cache et l’ouvre sur cet ordinateur : documents, images, sons et vidéos seulement, car un programme s’exécuterait.

| Option       | Rôle                                            |
| ------------ | ----------------------------------------------- |
| `--open, -o` | l’ouvre dans son application sur cet ordinateur |

## bp files upload

Envoyer des fichiers dans l’espace de travail.

En plus court : `bp files up`.

```sh
bp files upload [options] [chemin...]
```

Les données reçues par un tube sont envoyées aussi (echo test \| `bp files upload`), nommées par `--name` ; parmi les chemins, - est l’entrée standard. Tous les membres de l’espace de travail peuvent lire les fichiers. `--page` les ajoute à la fin d’une page, enregistrée comme nouvelle version : les images sont affichées, les autres fichiers joints. Affiche les fichiers, leurs ids seuls avec `--quiet`.

| Option          | Rôle                                                 |
| --------------- | ---------------------------------------------------- |
| `--page <page>` | les ajoute à la fin de cette page                    |
| `--name <nom>`  | envoie le fichier, ou l’entrée standard, sous ce nom |

## bp files download

Télécharger des fichiers.

En plus court : `bp files dl`.

```sh
bp files download [options] <fichier...>
```

Dans le dossier courant sous leur nom, ou dans le fichier ou dossier de `--output` (- pour la sortie standard). Un fichier déjà présent est remplacé après confirmation (`--yes` dans les scripts). `--variant` prend plutôt une image plus petite : voir les déclinaisons de `bp f show`.

| Option                  | Rôle                                                                        |
| ----------------------- | --------------------------------------------------------------------------- |
| `--output, -o <chemin>` | écrit dans ce chemin : un fichier, un dossier, ou - pour la sortie standard |
| `--variant <sorte>`     | plutôt cette sorte de déclinaison : thumbnail ou avatar                     |
| `--width <pixels>`      | la déclinaison large de ce nombre de pixels, sinon la plus large            |

## bp files delete

Supprimer définitivement des fichiers.

En plus court : `bp files rm`.

```sh
bp files delete [options] <fichier...>
```

Les fichiers n’ont pas de corbeille, et les pages qui en affichent un gardent une image ou une pièce jointe cassée. Demande confirmation (`--yes` dans les scripts).
