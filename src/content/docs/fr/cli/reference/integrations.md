---
# Written by `pnpm commands` from the help of bp: don’t edit it.
title: 'bp integrations'
description: 'Lister les intégrations de l’espace de travail, en ajouter et les gérer.'
editUrl: false
sidebar: { order: 31 }
translationOf: '8cc5f366fd29'
---

Lister les intégrations de l’espace de travail, en ajouter et les gérer.

En plus court : `bp int`.

Réservé aux administrateurs de l’espace de travail. Une intégration se désigne par son nom, son identifiant de mention (@acme) ou son identifiant. C’est un bot, membre de l’espace de travail, qui ne lit et n’écrit que ce que ses permissions autorisent et ce qu’il peut voir.

| Commande                                                            | Rôle                                                                                       |
| ------------------------------------------------------------------- | ------------------------------------------------------------------------------------------ |
| [`bp integrations list`](#bp-integrations-list)                     | Lister les intégrations, les premières ajoutées d’abord                                    |
| [`bp integrations show`](#bp-integrations-show)                     | Afficher une intégration : ce qu’elle est, ce qu’elle peut faire, et comment elle se porte |
| [`bp integrations preview`](#bp-integrations-preview)               | Afficher ce qu’est une intégration et ce qu’elle demande, sans l’ajouter                   |
| [`bp integrations add`](#bp-integrations-add)                       | Ajouter une intégration à l’espace de travail, par l’URL de son manifeste                  |
| [`bp integrations setup`](#bp-integrations-setup)                   | Terminer la configuration d’une intégration, ou la refaire                                 |
| [`bp integrations approve`](#bp-integrations-approve)               | Approuver la mise à jour d’une intégration, qui en demande plus                            |
| [`bp integrations remove`](#bp-integrations-remove)                 | Retirer des intégrations de l’espace de travail                                            |
| [`bp integrations secret`](#bp-integrations-secret)                 | Remplacer le secret d’une intégration                                                      |
| [`bp integrations secret rotate`](#bp-integrations-secret-rotate)   | Supprimer le secret et les jetons d’une intégration, et la configurer à nouveau            |
| [`bp integrations webhook`](#bp-integrations-webhook)               | Relancer le webhook d’une intégration                                                      |
| [`bp integrations webhook resume`](#bp-integrations-webhook-resume) | Relancer le webhook d’une intégration, suspendu après un jour d’échecs                     |
| [`bp integrations deliveries`](#bp-integrations-deliveries)         | Lister ce que le webhook d’une intégration a reçu, le dernier événement d’abord            |
| [`bp integrations calls`](#bp-integrations-calls)                   | Lister les appels à l’API d’une intégration, les derniers d’abord                          |
| [`bp integrations scopes`](#bp-integrations-scopes)                 | Lister les permissions que les intégrations peuvent demander                               |

## bp integrations list

Lister les intégrations, les premières ajoutées d’abord.

En plus court : `bp integrations ls`.

```sh
bp integrations list [options]
```

En mode interactif, une vue : Entrée affiche une intégration, n en ajoute une, s ouvre sa configuration, a approuve sa mise à jour, l liste les envois à son webhook, c ses appels, r relance son webhook, d la retire.

## bp integrations show

Afficher une intégration : ce qu’elle est, ce qu’elle peut faire, et comment elle se porte.

```sh
bp integrations show [options] <intégration>
```

## bp integrations preview

Afficher ce qu’est une intégration et ce qu’elle demande, sans l’ajouter.

```sh
bp integrations preview [options] <URL du manifeste>
```

## bp integrations add

Ajouter une intégration à l’espace de travail, par l’URL de son manifeste.

```sh
bp integrations add [options] <URL du manifeste>
```

Montre d’abord ce qu’elle demande, et l’ajoute une fois votre accord donné : son bot rejoint l’espace de travail, et le navigateur s’ouvre sur le site de l’intégration pour terminer sa configuration, dans les 5 minutes (`bp int setup` la rouvre). Une intégration retirée revient avec le même bot.

| Option                 | Rôle                                                                                               |
| ---------------------- | -------------------------------------------------------------------------------------------------- |
| `--digest <empreinte>` | ne l’ajoute que si son manifeste est encore celui de cette empreinte, que `bp int preview` affiche |
| `--no-browser`         | affiche le lien de la configuration au lieu de l’ouvrir                                            |

## bp integrations setup

Terminer la configuration d’une intégration, ou la refaire.

```sh
bp integrations setup [options] <intégration>
```

Ouvre le navigateur sur le site de l’intégration, avec un code qui sert une fois, pendant 5 minutes. Refaire la configuration remplace son secret.

| Option         | Rôle                                                    |
| -------------- | ------------------------------------------------------- |
| `--no-browser` | affiche le lien de la configuration au lieu de l’ouvrir |

## bp integrations approve

Approuver la mise à jour d’une intégration, qui en demande plus.

```sh
bp integrations approve [options] <intégration>
```

Montre d’abord les permissions et les événements qu’elle ajoute. D’ici là, l’intégration fonctionne telle qu’elle a été approuvée.

## bp integrations remove

Retirer des intégrations de l’espace de travail.

En plus court : `bp integrations rm`.

```sh
bp integrations remove [options] <intégration>...
```

Elles cessent aussitôt de fonctionner et leurs bots s’en vont ; ce que les bots ont écrit reste. Ajouter de nouveau le manifeste ramène les deux.

## bp integrations secret

Remplacer le secret d’une intégration.

## bp integrations secret rotate

Supprimer le secret et les jetons d’une intégration, et la configurer à nouveau.

```sh
bp integrations secret rotate [options] <intégration>
```

Pour un secret qui a fuité : l’intégration s’arrête aussitôt, jusqu’à ce que sa configuration, qui s’ouvre dans le navigateur, soit terminée.

| Option         | Rôle                                                    |
| -------------- | ------------------------------------------------------- |
| `--no-browser` | affiche le lien de la configuration au lieu de l’ouvrir |

## bp integrations webhook

Relancer le webhook d’une intégration.

## bp integrations webhook resume

Relancer le webhook d’une intégration, suspendu après un jour d’échecs.

```sh
bp integrations webhook resume [options] <intégration>
```

Les événements en attente sont renvoyés aussitôt. `bp int deliveries` `--failed` montre pourquoi il a échoué.

## bp integrations deliveries

Lister ce que le webhook d’une intégration a reçu, le dernier événement d’abord.

```sh
bp integrations deliveries [options] <intégration>
```

Gardés 7 jours. La réponse est le statut HTTP de son serveur, ou la raison pour laquelle il n’a pas pu être joint.

| Option                 | Rôle                                                         |
| ---------------------- | ------------------------------------------------------------ |
| `--limit, -L <nombre>` | affiche au plus ce nombre d’éléments (par défaut : 30)       |
| `--all`                | affiche tous les éléments, en récupérant toutes les pages    |
| `--failed`             | seulement ceux abandonnés, ou dont le dernier essai a échoué |

## bp integrations calls

Lister les appels à l’API d’une intégration, les derniers d’abord.

```sh
bp integrations calls [options] <intégration>
```

La route, la permission qu’elle demande, la réponse et l’objet concerné ; jamais ce qui a été envoyé ou répondu.

| Option                 | Rôle                                                      |
| ---------------------- | --------------------------------------------------------- |
| `--limit, -L <nombre>` | affiche au plus ce nombre d’éléments (par défaut : 30)    |
| `--all`                | affiche tous les éléments, en récupérant toutes les pages |
| `--failed`             | seulement ceux refusés ou en échec                        |

## bp integrations scopes

Lister les permissions que les intégrations peuvent demander.

```sh
bp integrations scopes [options]
```

Pour qui écrit un manifeste. Une permission d’écriture comprend celle de lecture.
