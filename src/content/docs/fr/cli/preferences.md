---
title: Les préférences de bp
description: Votre éditeur de texte, votre projet par défaut, les couleurs, vos raccourcis, et les variables que lit bp.
sidebar: { order: 15 }
translationOf: 'bc437f62fcdf'
---

```sh
bp config list                    # ce que vous pouvez régler, et sa valeur
bp config set theme dark
bp config unset theme             # revenir à la valeur par défaut
```

| Préférence        | Effet                                                               | Sans elle                                                   |
| ----------------- | ------------------------------------------------------------------- | ----------------------------------------------------------- |
| `editor`          | Le programme où vous écrivez les longs textes                       | `$VISUAL`, puis `$EDITOR`, puis vi (Bloc-notes sur Windows) |
| `default-project` | Le projet des commandes sur les tâches, les jalons et les sprints   | `--project` à chaque fois                                   |
| `theme`           | Des couleurs claires (`light`) ou sombres (`dark`)                  | Celles qui conviennent à votre terminal                     |
| `output`          | `interactive`, `plain`, `json` ou `jsonl`                           | Des vues en plein écran dans un terminal                    |
| `pager`           | Le programme qui montre les longs textes                            | `$PAGER`, ou celui de `bp`                                  |
| `images`          | Comment dessiner les images : `kitty`, `iterm`, `sixel` ou `blocks` | Ce que sait faire votre terminal                            |
| `device-name`     | Le nom de cet ordinateur dans vos sessions, ou `none`               | Son propre nom                                              |

Par exemple, pour écrire dans Visual Studio Code : `bp config set editor "code --wait"`.

## Vos propres raccourcis

Un **alias** est un nom court que vous donnez à une longue commande :

```sh
bp alias set retard "tasks mine --due-before today"
bp retard
```

`bp retard` liste maintenant vos tâches en retard. Ce que vous tapez après s’y ajoute : `bp retard --json`. Les options générales de `bp` se mettent avant : `bp -w club retard`. Un alias ne peut pas prendre le nom d’une commande existante. `bp alias list` les montre, et `bp alias rm retard` en supprime un.

## La langue

`bp` parle français et anglais. Il prend le premier de ces réglages qui existe : `--lang`, puis les variables `LC_ALL`, `LC_MESSAGES` et `LANG` de votre système. Pour l’avoir toujours en français, ajoutez cette ligne à `~/.zshrc` ou `~/.bashrc` :

```sh
alias bp="bp --lang fr"
```

## Aller plus loin

**Où c’est gardé :** `bp config path` donne le dossier, en général `~/.config/busypeople`, ou `%AppData%\busypeople` sur Windows. Le fichier `config.toml` contient vos préférences et vos alias : `bp config edit` l’ouvre.

**Des variables** font la même chose que des options, pour tout un terminal ou un script. Une option l’emporte sur sa variable.

| Variable                   | Équivaut à, ou sert à                                                                              |
| -------------------------- | -------------------------------------------------------------------------------------------------- |
| `BP_WORKSPACE`             | `--workspace`                                                                                      |
| `BP_TOKEN`                 | Une session pour les scripts : voyez [Utiliser bp dans des scripts](../scripts/)                   |
| `BP_NON_INTERACTIVE`, `CI` | `--non-interactive`                                                                                |
| `BP_CONFIG_DIR`            | `--config-dir`                                                                                     |
| `BP_CACHE_DIR`             | L’endroit où il garde ce qu’il peut redemander                                                     |
| `BP_TIMEOUT`               | `--timeout`                                                                                        |
| `BP_NO_IMAGES`, `NO_COLOR` | `--no-images`, `--no-color`                                                                        |
| `BP_IMAGES`                | La préférence `images`                                                                             |
| `BP_DEVICE_NAME`           | `--device-name`                                                                                    |
| `BP_VERBOSE`               | `--verbose`                                                                                        |
| `BP_E2EE_PASSPHRASE`       | La phrase secrète de vos [clés de chiffrement](../private-chats/), là où il n’y a pas de trousseau |

## Et ensuite ?

- Référence : [`bp config`](../reference/config/), [`bp alias`](../reference/alias/)
