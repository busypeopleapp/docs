---
# Written by `pnpm commands` from the help of bp: don’t edit it.
title: 'bp docs'
description: 'Lire et écrire les pages.'
editUrl: false
sidebar: { order: 9 }
translationOf: 'c67877d4232e'
---

Lire et écrire les pages.

En plus court : `bp d`.

Une page se désigne par son id, ou par son chemin depuis la racine : les noms de ses dossiers puis le sien, séparés par /, sans tenir compte de la casse (Specs/roadmap). Un dossier se désigne de la même façon ; / est la racine. `bp d ls` les liste. Sans sous-commande en mode interactif, l’explorateur de `bp d ls`, depuis la racine : Entrée ouvre un dossier ou une page, ctrl+o affiche l’aperçu d’une page, Retour arrière remonte.

| Commande                                                                  | Rôle                                                                                                    |
| ------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| [`bp docs list`](#bp-docs-list)                                           | Lister les dossiers et les pages d’un dossier                                                           |
| [`bp docs show`](#bp-docs-show)                                           | Afficher une page                                                                                       |
| [`bp docs create`](#bp-docs-create)                                       | Créer une page                                                                                          |
| [`bp docs import`](#bp-docs-import)                                       | Importer des fichiers Markdown ou HTML comme pages                                                      |
| [`bp docs export`](#bp-docs-export)                                       | Exporter une page en Markdown, HTML, PDF ou Word                                                        |
| [`bp docs edit`](#bp-docs-edit)                                           | Modifier le texte d’une page                                                                            |
| [`bp docs rename`](#bp-docs-rename)                                       | Renommer une page                                                                                       |
| [`bp docs move`](#bp-docs-move)                                           | Déplacer une page dans un autre dossier, ou la lier dans un dossier de plus                             |
| [`bp docs trash`](#bp-docs-trash)                                         | Mettre des pages à la corbeille                                                                         |
| [`bp docs trash list`](#bp-docs-trash-list)                               | Lister les pages et les dossiers de la corbeille                                                        |
| [`bp docs trash empty`](#bp-docs-trash-empty)                             | Supprimer définitivement toutes les pages et tous les dossiers de la corbeille                          |
| [`bp docs restore`](#bp-docs-restore)                                     | Sortir des pages de la corbeille                                                                        |
| [`bp docs purge`](#bp-docs-purge)                                         | Supprimer définitivement des pages de la corbeille                                                      |
| [`bp docs search`](#bp-docs-search)                                       | Chercher les pages par des mots de leur nom et de leur texte                                            |
| [`bp docs recent`](#bp-docs-recent)                                       | Lister les pages que j’ai ouvertes en dernier                                                           |
| [`bp docs favorites`](#bp-docs-favorites)                                 | Lister mes pages favorites                                                                              |
| [`bp docs shared`](#bp-docs-shared)                                       | Lister les pages et les dossiers partagés avec moi                                                      |
| [`bp docs favorite`](#bp-docs-favorite)                                   | Ajouter des pages à mes favoris                                                                         |
| [`bp docs unfavorite`](#bp-docs-unfavorite)                               | Retirer des pages de mes favoris                                                                        |
| [`bp docs follow`](#bp-docs-follow)                                       | Suivre les modifications de pages : j’en suis notifié                                                   |
| [`bp docs unfollow`](#bp-docs-unfollow)                                   | Ne plus suivre les modifications de pages                                                               |
| [`bp docs templates`](#bp-docs-templates)                                 | Lister les modèles                                                                                      |
| [`bp docs templates list`](#bp-docs-templates-list)                       | Lister les modèles, les pages dont `bp d create` `--template` part                                      |
| [`bp docs template`](#bp-docs-template)                                   | Faire d’une page un modèle, ou de nouveau une page                                                      |
| [`bp docs versions`](#bp-docs-versions)                                   | Lire les versions d’une page, et en restaurer une                                                       |
| [`bp docs versions list`](#bp-docs-versions-list)                         | Lister les versions d’une page, de la plus récente à la plus ancienne                                   |
| [`bp docs versions show`](#bp-docs-versions-show)                         | Afficher une version d’une page                                                                         |
| [`bp docs versions diff`](#bp-docs-versions-diff)                         | Afficher ce qu’une version a modifié, bloc par bloc                                                     |
| [`bp docs versions restore`](#bp-docs-versions-restore)                   | Restaurer une version d’une page : enregistrée de nouveau comme sa dernière version                     |
| [`bp docs history`](#bp-docs-history)                                     | Afficher l’historique d’un bloc d’une page, du plus récent au plus ancien                               |
| [`bp docs backlinks`](#bp-docs-backlinks)                                 | Lister les pages qui mènent à une page                                                                  |
| [`bp docs comments`](#bp-docs-comments)                                   | Lire et écrire les commentaires d’une page                                                              |
| [`bp docs comments list`](#bp-docs-comments-list)                         | Lister les fils de commentaires d’une page, du plus ancien au plus récent                               |
| [`bp docs comments add`](#bp-docs-comments-add)                           | Commenter une page, dans un nouveau fil                                                                 |
| [`bp docs comments reply`](#bp-docs-comments-reply)                       | Répondre dans le fil d’un commentaire                                                                   |
| [`bp docs comments resolve`](#bp-docs-comments-resolve)                   | Résoudre un fil de commentaires                                                                         |
| [`bp docs comments reopen`](#bp-docs-comments-reopen)                     | Rouvrir un fil de commentaires résolu                                                                   |
| [`bp docs comments edit`](#bp-docs-comments-edit)                         | Modifier un de vos commentaires                                                                         |
| [`bp docs comments delete`](#bp-docs-comments-delete)                     | Supprimer un commentaire                                                                                |
| [`bp docs comments react`](#bp-docs-comments-react)                       | Réagir à un commentaire avec un emoji : un emoji, ou le :shortcode: d’un emoji personnalisé             |
| [`bp docs comments unreact`](#bp-docs-comments-unreact)                   | Retirer une de vos réactions                                                                            |
| [`bp docs approvals`](#bp-docs-approvals)                                 | Approuver une version d’une page, ou demander des modifications                                         |
| [`bp docs approvals list`](#bp-docs-approvals-list)                       | Lister les décisions sur une version d’une page                                                         |
| [`bp docs approvals approve`](#bp-docs-approvals-approve)                 | Approuver une version d’une page                                                                        |
| [`bp docs approvals request-changes`](#bp-docs-approvals-request-changes) | Demander des modifications d’une version d’une page                                                     |
| [`bp docs access`](#bp-docs-access)                                       | Lire et modifier qui peut ouvrir une page                                                               |
| [`bp docs access get`](#bp-docs-access-get)                               | Afficher qui peut ouvrir une page, et comment                                                           |
| [`bp docs access set`](#bp-docs-access-set)                               | Modifier qui peut ouvrir une page                                                                       |
| [`bp docs owners`](#bp-docs-owners)                                       | Ajouter ou retirer les propriétaires d’une page                                                         |
| [`bp docs owners add`](#bp-docs-owners-add)                               | Rendre des membres propriétaires d’une page                                                             |
| [`bp docs owners rm`](#bp-docs-owners-rm)                                 | Retirer des propriétaires d’une page                                                                    |
| [`bp docs guests`](#bp-docs-guests)                                       | Inviter des personnes extérieures à l’espace de travail à lire une page                                 |
| [`bp docs guests list`](#bp-docs-guests-list)                             | Lister les invités d’une page                                                                           |
| [`bp docs guests invite`](#bp-docs-guests-invite)                         | Inviter des personnes à lire une page, par email                                                        |
| [`bp docs guests revoke`](#bp-docs-guests-revoke)                         | Révoquer l’invitation d’invités d’une page                                                              |
| [`bp docs properties`](#bp-docs-properties)                               | Lire et modifier le statut, la relecture et les labels d’une page                                       |
| [`bp docs properties get`](#bp-docs-properties-get)                       | Afficher le statut, la date de relecture, les relecteurs et les labels d’une page                       |
| [`bp docs properties set`](#bp-docs-properties-set)                       | Modifier le statut, la date de relecture, les relecteurs ou les labels d’une page                       |
| [`bp docs labels`](#bp-docs-labels)                                       | Gérer les catégories de labels et leurs valeurs                                                         |
| [`bp docs labels list`](#bp-docs-labels-list)                             | Lister les catégories de labels et leurs valeurs                                                        |
| [`bp docs labels add`](#bp-docs-labels-add)                               | Ajouter une catégorie de labels                                                                         |
| [`bp docs labels update`](#bp-docs-labels-update)                         | Modifier une catégorie de labels                                                                        |
| [`bp docs labels rm`](#bp-docs-labels-rm)                                 | Supprimer une catégorie de labels et ses valeurs                                                        |
| [`bp docs labels values`](#bp-docs-labels-values)                         | Gérer les valeurs d’une catégorie de labels                                                             |
| [`bp docs labels values add`](#bp-docs-labels-values-add)                 | Ajouter une valeur à une catégorie de labels                                                            |
| [`bp docs labels values update`](#bp-docs-labels-values-update)           | Modifier ou déplacer une valeur d’une catégorie de labels                                               |
| [`bp docs labels values rm`](#bp-docs-labels-values-rm)                   | Supprimer une valeur d’une catégorie de labels                                                          |
| [`bp docs link`](#bp-docs-link)                                           | Lier une page à des projets et des tâches                                                               |
| [`bp docs unlink`](#bp-docs-unlink)                                       | Délier une page de projets et de tâches                                                                 |
| [`bp docs read-first`](#bp-docs-read-first)                               | Les pages que les nouveaux venus lisent en premier : de l’espace de travail, d’un groupe ou d’un projet |
| [`bp docs read-first list`](#bp-docs-read-first-list)                     | Lister les pages à lire en premier, dans leur ordre                                                     |
| [`bp docs read-first pin`](#bp-docs-read-first-pin)                       | Ajouter des pages à lire en premier, en fin de liste                                                    |
| [`bp docs read-first unpin`](#bp-docs-read-first-unpin)                   | Retirer des pages des pages à lire en premier                                                           |
| [`bp docs read-first order`](#bp-docs-read-first-order)                   | Ordonner les pages à lire en premier                                                                    |
| [`bp docs editors`](#bp-docs-editors)                                     | Lister qui a une page ouverte en ce moment                                                              |

## bp docs list

Lister les dossiers et les pages d’un dossier.

En plus court : `bp docs ls`.

```sh
bp docs list [options] [dossier]
```

Sans dossier, la racine. `--tree` liste aussi les dossiers en dessous, aussi profond qu’ils aillent (100 entrées au plus) ; `--project` liste plutôt les pages liées à un projet. Dans la vue interactive, comme dans un explorateur de fichiers, Entrée ouvre un dossier ou une page, Retour arrière remonte au dossier parent, et ctrl+o aperçoit une page avec ses images.

| Option                   | Rôle                                                      |
| ------------------------ | --------------------------------------------------------- |
| `--limit, -L <nombre>`   | affiche au plus ce nombre d’éléments (par défaut : 30)    |
| `--all`                  | affiche tous les éléments, en récupérant toutes les pages |
| `--tree, -t`             | liste aussi le contenu des sous-dossiers                  |
| `--project, -p <projet>` | liste plutôt les pages liées à ce projet                  |

## bp docs show

Afficher une page.

En plus court : `bp docs cat`.

```sh
bp docs show [options] <page>
```

Mise en forme en mode interactif, avec ses images ; en texte brut son Markdown, les liens nommés et les widgets en texte ; tel quel avec `--raw` dans tous les modes. Quand elle s’ouvre dans le lecteur, e la modifie ; tab va à un diagramme ou une formule, que entrée modifie alors seul, dans votre éditeur s’il y en a un.

| Option                   | Rôle                                                |
| ------------------------ | --------------------------------------------------- |
| `--version, -V <numéro>` | affiche ce numéro de version                        |
| `--raw`                  | affiche son Markdown tel quel                       |
| `--web, -W`              | l’ouvre dans le navigateur plutôt que de l’afficher |

## bp docs create

Créer une page.

En plus court : `bp docs new`.

```sh
bp docs create [options] <titre>
```

Vide, ou avec le texte de `--body`, `--body-file` ou `--editor`, ou une copie de la page de `--template`. À la racine sans `--folder`.

| Option                      | Rôle                                                                         |
| --------------------------- | ---------------------------------------------------------------------------- |
| `--folder <dossier>`        | la crée dans ce dossier                                                      |
| `--template <page>`         | part de ce modèle, ou de n’importe quelle page                               |
| `--project, -p <projet>`    | la lie à ce projet                                                           |
| `--body, -b <Markdown>`     | le texte, en Markdown                                                        |
| `--body-file, -F <fichier>` | lit le texte, en Markdown, dans ce fichier ; - lit l’entrée standard         |
| `--editor, -e`              | écrit le texte dans l’éditeur (`$VISUAL`, `$EDITOR` ou la préférence editor) |

## bp docs import

Importer des fichiers Markdown ou HTML comme pages.

```sh
bp docs import [options] <fichier...>
```

Chaque fichier donne une page nommée d’après son premier titre (le title du HTML), sinon d’après le nom du fichier ; - lit l’entrée standard. Le format vient de l’extension (.html, .htm), sinon de `--format`. 1 Mio par fichier au plus.

| Option                  | Rôle                        |
| ----------------------- | --------------------------- |
| `--folder <dossier>`    | les importe dans ce dossier |
| `--format, -f <format>` | le format : md ou html      |

## bp docs export

Exporter une page en Markdown, HTML, PDF ou Word.

```sh
bp docs export [options] <page>
```

Écrite sur la sortie standard, ou dans le fichier de `--output`. Le PDF et le Word vont dans un fichier quand la sortie standard est un terminal.

| Option                   | Rôle                                                              |
| ------------------------ | ----------------------------------------------------------------- |
| `--format, -f <format>`  | le format : md, html, pdf ou docx (par défaut : "md")             |
| `--output, -o <fichier>` | l’écrit dans ce fichier                                           |
| `--toc`                  | commence par une table des matières (html, pdf, docx)             |
| `--comments`             | ajoute les fils de commentaires en notes de fin (html, pdf, docx) |
| `--paper <taille>`       | la taille du papier d’un PDF : a4 ou letter                       |

## bp docs edit

Modifier le texte d’une page.

```sh
bp docs edit [options] <page>
```

Son Markdown, venu de `--body` ou `--body-file`, ou écrit dans l’éditeur (`--editor`, et par défaut en mode interactif), est enregistré comme une nouvelle version. Si quelqu’un a enregistré la page entre-temps, rien n’est enregistré et bp sort avec le code 6 : relisez-la et refaites la modification dessus.

| Option                      | Rôle                                                                         |
| --------------------------- | ---------------------------------------------------------------------------- |
| `--body, -b <Markdown>`     | le texte, en Markdown                                                        |
| `--body-file, -F <fichier>` | lit le texte, en Markdown, dans ce fichier ; - lit l’entrée standard         |
| `--editor, -e`              | écrit le texte dans l’éditeur (`$VISUAL`, `$EDITOR` ou la préférence editor) |

## bp docs rename

Renommer une page.

En plus court : `bp docs mv`.

```sh
bp docs rename [options] <page> <titre>
```

## bp docs move

Déplacer une page dans un autre dossier, ou la lier dans un dossier de plus.

```sh
bp docs move [options] <page>
```

`--to` déplace la page dans le dossier (/ pour la racine) ; avec `--link`, la page reste où elle est et apparaît aussi dans ce dossier. `--unlink` la retire d’un dossier où elle est liée.

| Option               | Rôle                                    |
| -------------------- | --------------------------------------- |
| `--to <dossier>`     | le dossier où la déplacer               |
| `--link`             | la lie plutôt dans le dossier de `--to` |
| `--unlink <dossier>` | la délie de ce dossier                  |

## bp docs trash

Mettre des pages à la corbeille.

En plus court : `bp docs rm`.

`bp d restore` les en sort ; `bp d trash ls` liste la corbeille, `bp d trash empty` la vide définitivement. Une page nommée ls ou empty s’écrit avec son chemin : /ls. Sans arguments en mode interactif, la corbeille s’ouvre : r restaure, d supprime définitivement.

## bp docs trash list

Lister les pages et les dossiers de la corbeille.

En plus court : `bp docs trash ls`.

```sh
bp docs trash list [options]
```

## bp docs trash empty

Supprimer définitivement toutes les pages et tous les dossiers de la corbeille.

```sh
bp docs trash empty [options]
```

Ceux que je gère, comme `bp d trash ls` les liste. Ils ne pourront plus être restaurés.

## bp docs restore

Sortir des pages de la corbeille.

```sh
bp docs restore [options] <page...>
```

Une page se désigne par son id ou son nom, comme `bp d trash ls` les liste. Elle retourne dans son dossier.

## bp docs purge

Supprimer définitivement des pages de la corbeille.

```sh
bp docs purge [options] <page...>
```

Une page se désigne par son id ou son nom, comme `bp d trash ls` les liste. Elle ne pourra plus être restaurée.

## bp docs search

Chercher les pages par des mots de leur nom et de leur texte.

```sh
bp docs search [options] <mots...>
```

Les pages dont le nom ou le texte contient des mots commençant par chacun d’eux, les meilleures d’abord.

| Option                    | Rôle                                                                   |
| ------------------------- | ---------------------------------------------------------------------- |
| `--limit, -L <nombre>`    | affiche au plus ce nombre d’éléments (par défaut : 30)                 |
| `--all`                   | affiche tous les éléments, en récupérant toutes les pages              |
| `--label, -l <étiquette>` | les pages avec cette étiquette, catégorie::valeur (à répéter)          |
| `--labels <filtre>`       | un filtre d’étiquettes, comme status::draft and not team::\[ops, web\] |

## bp docs recent

Lister les pages que j’ai ouvertes en dernier.

```sh
bp docs recent [options]
```

## bp docs favorites

Lister mes pages favorites.

En plus court : `bp docs fav`.

```sh
bp docs favorites [options]
```

## bp docs shared

Lister les pages et les dossiers partagés avec moi.

```sh
bp docs shared [options]
```

Ceux que je vois sans voir le dossier où ils sont : `bp d ls` ne les liste donc pas.

## bp docs favorite

Ajouter des pages à mes favoris.

```sh
bp docs favorite [options] <page...>
```

## bp docs unfavorite

Retirer des pages de mes favoris.

```sh
bp docs unfavorite [options] <page...>
```

## bp docs follow

Suivre les modifications de pages : j’en suis notifié.

```sh
bp docs follow [options] <page...>
```

## bp docs unfollow

Ne plus suivre les modifications de pages.

```sh
bp docs unfollow [options] <page...>
```

## bp docs templates

Lister les modèles.

## bp docs templates list

Lister les modèles, les pages dont `bp d create` `--template` part.

En plus court : `bp docs templates ls`.

```sh
bp docs templates list [options]
```

## bp docs template

Faire d’une page un modèle, ou de nouveau une page.

```sh
bp docs template [options] <page> <on|off>
```

`bp d templates ls` liste les modèles ; `bp d create` `--template` crée une page à partir de l’un d’eux.

## bp docs versions

Lire les versions d’une page, et en restaurer une.

En plus court : `bp docs v`.

Une version est désignée par son numéro, comme `bp d versions ls` l’affiche. Chaque enregistrement d’une page est une version ; en restaurer une l’enregistre de nouveau comme la dernière.

## bp docs versions list

Lister les versions d’une page, de la plus récente à la plus ancienne.

En plus court : `bp docs versions ls`.

```sh
bp docs versions list [options] <page>
```

QUI indique la personne qui a enregistré la version ; rien ne s’affiche quand le serveur ne le gardait pas encore. MODIFICATIONS compte les blocs (paragraphes, titres, éléments de liste...) que chaque version a ajoutés (+), modifiés (~) et retirés (-). En mode interactif, Entrée lit une version, ctrl+o l’aperçoit avec ses images et d affiche ses modifications.

## bp docs versions show

Afficher une version d’une page.

En plus court : `bp docs versions cat`.

```sh
bp docs versions show [options] <page> <version>
```

Rendue en mode interactif, avec ses images ; son Markdown en texte brut, et avec `--raw` dans tous les modes. Comme `bp d show` `--version`.

| Option  | Rôle                          |
| ------- | ----------------------------- |
| `--raw` | affiche son Markdown tel quel |

## bp docs versions diff

Afficher ce qu’une version a modifié, bloc par bloc.

```sh
bp docs versions diff [options] <page> [version]
```

Les blocs (paragraphes, titres, éléments de liste...) que la version a ajoutés (+), retirés (-) ou modifiés (- avant, + après), par rapport à la version précédente ; la dernière version par défaut.

## bp docs versions restore

Restaurer une version d’une page : enregistrée de nouveau comme sa dernière version.

```sh
bp docs versions restore [options] <page> <version>
```

## bp docs history

Afficher l’historique d’un bloc d’une page, du plus récent au plus ancien.

```sh
bp docs history [options] <page> <bloc>
```

Un bloc est un paragraphe, titre, liste... de premier niveau de la page, désigné par son id : la complétion les liste avec leur texte.

## bp docs backlinks

Lister les pages qui mènent à une page.

```sh
bp docs backlinks [options] <page>
```

## bp docs comments

Lire et écrire les commentaires d’une page.

En plus court : `bp docs cm`.

Les commentaires sont en fils, sur la page ou sur un de ses blocs. Un commentaire est désigné par sa place, comme `bp d comments ls` l’affiche (1.2 : le deuxième commentaire du premier fil), ou par son id ; un fil par son numéro (1), ou par n’importe lequel de ses commentaires.

## bp docs comments list

Lister les fils de commentaires d’une page, du plus ancien au plus récent.

En plus court : `bp docs comments ls`.

```sh
bp docs comments list [options] <page>
```

## bp docs comments add

Commenter une page, dans un nouveau fil.

```sh
bp docs comments add [options] <page>
```

Le commentaire est du Markdown, sans titres ni tableaux, venant de `--body`, `--body-file` ou de l’éditeur ; sans eux, l’éditeur s’ouvre en mode interactif. `--block` ouvre le fil sur un bloc de la page, sur toute la page sinon.

| Option                      | Rôle                                                                         |
| --------------------------- | ---------------------------------------------------------------------------- |
| `--block <bloc>`            | ouvre le fil sur ce bloc de la page, par id : la complétion les liste        |
| `--body, -b <Markdown>`     | le texte, en Markdown                                                        |
| `--body-file, -F <fichier>` | lit le texte, en Markdown, dans ce fichier ; - lit l’entrée standard         |
| `--editor, -e`              | écrit le texte dans l’éditeur (`$VISUAL`, `$EDITOR` ou la préférence editor) |

## bp docs comments reply

Répondre dans le fil d’un commentaire.

```sh
bp docs comments reply [options] <page> <commentaire>
```

La réponse est du Markdown, sans titres ni tableaux, venant de `--body`, `--body-file` ou de l’éditeur ; sans eux, l’éditeur s’ouvre en mode interactif.

| Option                      | Rôle                                                                         |
| --------------------------- | ---------------------------------------------------------------------------- |
| `--body, -b <Markdown>`     | le texte, en Markdown                                                        |
| `--body-file, -F <fichier>` | lit le texte, en Markdown, dans ce fichier ; - lit l’entrée standard         |
| `--editor, -e`              | écrit le texte dans l’éditeur (`$VISUAL`, `$EDITOR` ou la préférence editor) |

## bp docs comments resolve

Résoudre un fil de commentaires.

```sh
bp docs comments resolve [options] <page> <fil>
```

## bp docs comments reopen

Rouvrir un fil de commentaires résolu.

```sh
bp docs comments reopen [options] <page> <fil>
```

## bp docs comments edit

Modifier un de vos commentaires.

```sh
bp docs comments edit [options] <page> <commentaire>
```

Le nouveau texte vient de `--body`, `--body-file` ou de l’éditeur, ouvert sur le commentaire ; sans eux, l’éditeur s’ouvre en mode interactif.

| Option                      | Rôle                                                                         |
| --------------------------- | ---------------------------------------------------------------------------- |
| `--body, -b <Markdown>`     | le texte, en Markdown                                                        |
| `--body-file, -F <fichier>` | lit le texte, en Markdown, dans ce fichier ; - lit l’entrée standard         |
| `--editor, -e`              | écrit le texte dans l’éditeur (`$VISUAL`, `$EDITOR` ou la préférence editor) |

## bp docs comments delete

Supprimer un commentaire.

En plus court : `bp docs comments rm`.

```sh
bp docs comments delete [options] <page> <commentaire>
```

## bp docs comments react

Réagir à un commentaire avec un emoji : un emoji, ou le :shortcode: d’un emoji personnalisé.

```sh
bp docs comments react [options] <page> <commentaire> <emoji>
```

## bp docs comments unreact

Retirer une de vos réactions.

```sh
bp docs comments unreact [options] <page> <commentaire> <emoji>
```

## bp docs approvals

Approuver une version d’une page, ou demander des modifications.

Les décisions portent sur une version de la page : la dernière, sauf avec `--version`. Les membres et les invités avec `--can-approve` décident.

## bp docs approvals list

Lister les décisions sur une version d’une page.

En plus court : `bp docs approvals ls`.

```sh
bp docs approvals list [options] <page>
```

| Option                   | Rôle                                         |
| ------------------------ | -------------------------------------------- |
| `--version, -V <numéro>` | le numéro de version, la dernière par défaut |

## bp docs approvals approve

Approuver une version d’une page.

```sh
bp docs approvals approve [options] <page>
```

| Option                   | Rôle                                         |
| ------------------------ | -------------------------------------------- |
| `--version, -V <numéro>` | le numéro de version, la dernière par défaut |
| `--note, -n <note>`      | une note avec la décision                    |

## bp docs approvals request-changes

Demander des modifications d’une version d’une page.

```sh
bp docs approvals request-changes [options] <page>
```

| Option                   | Rôle                                         |
| ------------------------ | -------------------------------------------- |
| `--version, -V <numéro>` | le numéro de version, la dernière par défaut |
| `--note, -n <note>`      | une note avec la décision                    |

## bp docs access

Lire et modifier qui peut ouvrir une page.

Chaque entrée donne un niveau, view, comment, edit ou manage, aux membres de l’espace de travail, à un membre, à un groupe ou aux membres d’un projet. Une page reçoit aussi l’accès de ses dossiers, sauf si elle est restreinte : seules ses propres entrées comptent alors.

## bp docs access get

Afficher qui peut ouvrir une page, et comment.

```sh
bp docs access get [options] <page>
```

## bp docs access set

Modifier qui peut ouvrir une page.

```sh
bp docs access set [options] <page>
```

Ne modifie que les entrées données, et garde les autres : `--member` alice@example.com=edit, `--group` design=comment, `--project` mobile=view, `--workspace` view ; none retire un accès. `--restricted=false` redonne à la page l’accès de ses dossiers.

| Option                          | Rôle                                                                                                |
| ------------------------------- | --------------------------------------------------------------------------------------------------- |
| `--restricted`                  | seules les entrées de la page comptent, pas celles de ses dossiers                                  |
| `--workspace <niveau>`          | le niveau des membres de l’espace de travail : view, comment, edit, manage, ou none pour le retirer |
| `--member <membre=niveau>`      | l’accès d’un membre : membre=niveau (à répéter)                                                     |
| `--group <groupe=niveau>`       | l’accès d’un groupe : groupe=niveau (à répéter)                                                     |
| `--project, -p <projet=niveau>` | l’accès des membres d’un projet : projet=niveau (à répéter)                                         |

## bp docs owners

Ajouter ou retirer les propriétaires d’une page.

Un propriétaire gère la page, quel que soit son accès. Un membre est désigné par son email, son nom, son id ou me.

## bp docs owners add

Rendre des membres propriétaires d’une page.

```sh
bp docs owners add [options] <page> <membre...>
```

## bp docs owners rm

Retirer des propriétaires d’une page.

En plus court : `bp docs owners remove`.

```sh
bp docs owners rm [options] <page> <membre...>
```

## bp docs guests

Inviter des personnes extérieures à l’espace de travail à lire une page.

Un invité reçoit par email un lien pour lire la page, et pour l’approuver avec `--can-approve`. Un invité est désigné par son email ou son id.

## bp docs guests list

Lister les invités d’une page.

En plus court : `bp docs guests ls`.

```sh
bp docs guests list [options] <page>
```

## bp docs guests invite

Inviter des personnes à lire une page, par email.

```sh
bp docs guests invite [options] <page> <email...>
```

| Option          | Rôle                                                         |
| --------------- | ------------------------------------------------------------ |
| `--can-approve` | ils peuvent approuver la page, ou demander des modifications |

## bp docs guests revoke

Révoquer l’invitation d’invités d’une page.

En plus court : `bp docs guests rm`.

```sh
bp docs guests revoke [options] <page> <invité...>
```

## bp docs properties

Lire et modifier le statut, la relecture et les labels d’une page.

En plus court : `bp docs props`.

## bp docs properties get

Afficher le statut, la date de relecture, les relecteurs et les labels d’une page.

```sh
bp docs properties get [options] <page>
```

## bp docs properties set

Modifier le statut, la date de relecture, les relecteurs ou les labels d’une page.

```sh
bp docs properties set [options] <page>
```

Ne modifie que ce que donnent les options. Un label s’écrit catégorie::valeur, voir `bp d labels ls` ; none efface le statut ou la date de relecture.

| Option                    | Rôle                                                                   |
| ------------------------- | ---------------------------------------------------------------------- |
| `--status <statut>`       | le statut : draft, in_progress, in_review, published, archived ou none |
| `--review-date <jour>`    | le jour avant lequel la relire, AAAA-MM-JJ, ou none                    |
| `--add-reviewer <membre>` | ajoute ce membre aux relecteurs (à répéter)                            |
| `--rm-reviewer <membre>`  | retire ce membre des relecteurs (à répéter)                            |
| `--add-label <étiquette>` | ajoute cette étiquette (à répéter)                                     |
| `--rm-label <étiquette>`  | retire cette étiquette (à répéter)                                     |

## bp docs labels

Gérer les catégories de labels et leurs valeurs.

En plus court : `bp docs lb`.

Un label est une valeur d’une catégorie, écrite catégorie::valeur (status::draft). Une catégorie est à choix unique sauf avec `--multiple`. Les catégories de labels des pages sont celles de l’espace de travail : `bp d properties set` donne des labels à une page.

## bp docs labels list

Lister les catégories de labels et leurs valeurs.

En plus court : `bp docs labels ls`.

```sh
bp docs labels list [options]
```

## bp docs labels add

Ajouter une catégorie de labels.

En plus court : `bp docs labels create`.

```sh
bp docs labels add [options] <nom> [valeur...]
```

| Option                        | Rôle                                                            |
| ----------------------------- | --------------------------------------------------------------- |
| `--short <nom>`               | un nom court de 1 à 5 caractères, affiché là où la place manque |
| `--color <couleur>`           | sa couleur, comme #0a6cb0                                       |
| `--description <description>` | sa description                                                  |
| `--multiple`                  | une page peut avoir plusieurs de ses valeurs                    |
| `--priority <priorité>`       | sa priorité, de 0 (affichée en premier) à 5 (en dernier)        |

## bp docs labels update

Modifier une catégorie de labels.

En plus court : `bp docs labels edit`.

```sh
bp docs labels update [options] <catégorie>
```

| Option                        | Rôle                                                            |
| ----------------------------- | --------------------------------------------------------------- |
| `--name <nom>`                | le nouveau nom                                                  |
| `--short <nom>`               | un nom court de 1 à 5 caractères, affiché là où la place manque |
| `--color <couleur>`           | sa couleur, comme #0a6cb0                                       |
| `--description <description>` | sa description                                                  |
| `--multiple`                  | une page peut avoir plusieurs de ses valeurs                    |
| `--priority <priorité>`       | sa priorité, de 0 (affichée en premier) à 5 (en dernier)        |

## bp docs labels rm

Supprimer une catégorie de labels et ses valeurs.

En plus court : `bp docs labels remove`, `bp docs labels delete`.

```sh
bp docs labels rm [options] <catégorie>
```

## bp docs labels values

Gérer les valeurs d’une catégorie de labels.

En plus court : `bp docs labels v`.

## bp docs labels values add

Ajouter une valeur à une catégorie de labels.

En plus court : `bp docs labels values create`.

```sh
bp docs labels values add [options] <catégorie> <valeur>
```

| Option                        | Rôle                                                            |
| ----------------------------- | --------------------------------------------------------------- |
| `--short <nom>`               | un nom court de 1 à 5 caractères, affiché là où la place manque |
| `--color <couleur>`           | sa couleur, comme #0a6cb0                                       |
| `--description <description>` | sa description                                                  |

## bp docs labels values update

Modifier ou déplacer une valeur d’une catégorie de labels.

En plus court : `bp docs labels values edit`.

```sh
bp docs labels values update [options] <catégorie> <valeur>
```

| Option                        | Rôle                                                            |
| ----------------------------- | --------------------------------------------------------------- |
| `--name <nom>`                | le nouveau nom                                                  |
| `--position <position>`       | sa nouvelle position dans la catégorie, à partir de 0           |
| `--short <nom>`               | un nom court de 1 à 5 caractères, affiché là où la place manque |
| `--color <couleur>`           | sa couleur, comme #0a6cb0                                       |
| `--description <description>` | sa description                                                  |

## bp docs labels values rm

Supprimer une valeur d’une catégorie de labels.

En plus court : `bp docs labels values remove`, `bp docs labels values delete`.

```sh
bp docs labels values rm [options] <catégorie> <valeur>
```

## bp docs link

Lier une page à des projets et des tâches.

```sh
bp docs link [options] <page>
```

Une page liée apparaît dans les pages du projet, ou dans celles de la tâche (`bp t pages`). `bp d move` `--link` range une page dans un dossier de plus.

| Option                   | Rôle                                  |
| ------------------------ | ------------------------------------- |
| `--project, -p <projet>` | un projet, par slug ou id (à répéter) |
| `--task, -t <tâche>`     | une tâche, comme #124 (à répéter)     |

## bp docs unlink

Délier une page de projets et de tâches.

```sh
bp docs unlink [options] <page>
```

| Option                   | Rôle                                  |
| ------------------------ | ------------------------------------- |
| `--project, -p <projet>` | un projet, par slug ou id (à répéter) |
| `--task, -t <tâche>`     | une tâche, comme #124 (à répéter)     |

## bp docs read-first

Les pages que les nouveaux venus lisent en premier : de l’espace de travail, d’un groupe ou d’un projet.

En plus court : `bp docs rf`.

La liste de l’espace de travail par défaut ; `--group` pour un groupe de membres, `--project` pour les membres d’un projet. Épingler, désépingler et ordonner demandent un admin de l’espace de travail.

## bp docs read-first list

Lister les pages à lire en premier, dans leur ordre.

En plus court : `bp docs read-first ls`.

```sh
bp docs read-first list [options]
```

| Option                   | Rôle                                                                                               |
| ------------------------ | -------------------------------------------------------------------------------------------------- |
| `--group <groupe>`       | les pages de ce groupe de membres                                                                  |
| `--project, -p <projet>` | les pages des membres de ce projet                                                                 |
| `--all`                  | toutes les pages épinglées, celles que je ne peux pas ouvrir aussi (admins de l’espace de travail) |

## bp docs read-first pin

Ajouter des pages à lire en premier, en fin de liste.

```sh
bp docs read-first pin [options] <page...>
```

| Option                   | Rôle                               |
| ------------------------ | ---------------------------------- |
| `--group <groupe>`       | les pages de ce groupe de membres  |
| `--project, -p <projet>` | les pages des membres de ce projet |

## bp docs read-first unpin

Retirer des pages des pages à lire en premier.

```sh
bp docs read-first unpin [options] <page...>
```

| Option                   | Rôle                               |
| ------------------------ | ---------------------------------- |
| `--group <groupe>`       | les pages de ce groupe de membres  |
| `--project, -p <projet>` | les pages des membres de ce projet |

## bp docs read-first order

Ordonner les pages à lire en premier.

```sh
bp docs read-first order [options] <page...>
```

Les pages données passent en premier, dans cet ordre ; les autres pages épinglées gardent leur ordre après elles.

| Option                   | Rôle                               |
| ------------------------ | ---------------------------------- |
| `--group <groupe>`       | les pages de ce groupe de membres  |
| `--project, -p <projet>` | les pages des membres de ce projet |

## bp docs editors

Lister qui a une page ouverte en ce moment.

```sh
bp docs editors [options] <page>
```
