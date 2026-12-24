---
title: Les pages et les fichiers avec bp
description: Lire, écrire, importer et exporter des pages depuis le terminal, envoyer ou télécharger des fichiers.
sidebar: { order: 7 }
translationOf: '80aa9674e7a4'
---

Une [**page**](../../documents/write-a-page/) est un document de l’espace de travail, écrit à plusieurs. Les pages sont rangées dans des **dossiers**, comme sur un ordinateur. Dans `bp`, la commande est `docs`.

## Trouver une page

```sh
bp docs                       # parcourir les dossiers, en plein écran
bp docs list Fournisseurs     # ce que contient un dossier
bp docs search traiteur       # par les mots du texte ou du titre
bp docs recent                # celles que vous avez ouvertes en dernier
bp docs favorites             # vos favoris
```

Dans la vue en plein écran, Entrée ouvre un dossier ou une page, et Retour arrière remonte.

## Lire et écrire

Une page se nomme par son chemin : ses dossiers, puis son titre, séparés par `/`.

```sh
bp docs show "Fournisseurs/Liste des courses"
bp docs create "Liste des courses" --folder Fournisseurs --body "- [ ] Ballons"
bp docs edit "Fournisseurs/Liste des courses"
```

`edit` ouvre le texte dans votre éditeur, en [Markdown](../../documents/import-and-export/) : `# Titre`, `**gras**`, `- [ ] une case à cocher`. Enregistrez et fermez : `bp` enregistre une nouvelle version.

> [!NOTE]
> Quelqu’un a enregistré la page pendant que vous écriviez ? `bp` n’enregistre rien et vous le dit, plutôt que d’effacer son travail. Relisez la page, puis faites-y votre changement.

## Faire entrer des fichiers, sortir des pages

```sh
bp docs import regles.md --folder Fournisseurs
bp docs export "Fournisseurs/Liste des courses" --output liste.md
bp docs export "Fournisseurs/Liste des courses" --format docx --output liste.docx
```

Vous pouvez importer du Markdown et du HTML, jusqu’à 1 Mio par fichier. Vous pouvez exporter en `md`, `html`, `pdf` et `docx` (Word). Le PDF demande un convertisseur sur le serveur : sans lui, `bp` répond **Instance has no PDF converter**.

## Ranger et partager

| Vous voulez                          | Tapez                                                                                 |
| ------------------------------------ | ------------------------------------------------------------------------------------- |
| Créer un dossier                     | `bp folders create Fournisseurs/2027 --parents`                                       |
| Déplacer une page                    | `bp docs move "Fournisseurs/Liste des courses" --to Fournisseurs/2027`                |
| La renommer                          | `bp docs rename "Fournisseurs/Liste des courses" "À acheter"`                         |
| Voir qui peut l’ouvrir               | `bp docs access get "Fournisseurs/Liste des courses"`                                 |
| Laisser quelqu’un la modifier        | `bp docs access set "Fournisseurs/Liste des courses" --member karim@example.com=edit` |
| La faire lire à une personne externe | `bp docs guests invite "Fournisseurs/Liste des courses" imprimeur@example.com`        |
| La commenter                         | `bp docs comments add "Fournisseurs/Liste des courses" --body "Combien ?"`            |
| L’approuver                          | `bp docs approvals approve "Fournisseurs/Liste des courses"`                          |
| La mettre à la corbeille             | `bp docs trash "Fournisseurs/Liste des courses"`                                      |
| L’en sortir                          | `bp docs restore "Liste des courses"`                                                 |

## Revenir en arrière

À chaque enregistrement d’une page, l’ancien texte est gardé : c’est une [**version**](../../documents/versions/).

```sh
bp docs versions list "Fournisseurs/Liste des courses"      # qui, quand
bp docs versions diff "Fournisseurs/Liste des courses"      # ce que la dernière a changé
bp docs versions restore "Fournisseurs/Liste des courses" 2 # revenir à la version 2
```

## Les fichiers

```sh
bp files upload plan.pdf                                          # dans l’espace de travail
bp files upload salle.jpg --page "Fournisseurs/Liste des courses" # à la fin d’une page
bp files list --type image
bp files download plan.pdf --output ~/Desktop
```

> [!WARNING]
> Tous les membres de l’espace de travail peuvent lire un fichier envoyé ainsi. Il n’y a pas de corbeille pour les fichiers : `bp files delete` est définitif.

Pour envoyer un fichier dans une discussion, voyez [Les discussions](../chats/#envoyer-un-message).

## Essayez vous-même

1. Créez une page : `bp docs create "Mon essai" --body "Bonjour"`. Les membres qui peuvent ouvrir le premier dossier la voient.
2. Lisez-la : `bp docs show "Mon essai"`.
3. Modifiez-la : `bp docs edit "Mon essai"`. Écrivez une ligne, enregistrez, fermez.
4. Comparez les deux textes : `bp docs versions diff "Mon essai"`. La ligne ajoutée a un `+`.
5. Mettez-la à la corbeille : `bp docs trash "Mon essai"`.

## Aller plus loin

- **Modèles :** `bp docs templates list`, puis `bp docs create "Réunion du 4 mai" --template "Réunions/Compte rendu de réunion"`.
- **Niveaux d’accès :** `view` (voir), `comment` (commenter), `edit` (modifier), `manage` (gérer), et `none` pour le retirer. Les règles sont celles de [Partager une page](../../documents/share-a-page/).
- **Les images** s’affichent dans la page quand votre terminal sait les dessiner : c’est le cas de kitty, Ghostty, WezTerm, iTerm2, foot et du Terminal Windows. Ailleurs, vous voyez une version floue ou le nom de l’image. `bp doctor` vous le dit.
- **Pendant la lecture,** `e` modifie la page et `q` quitte.

## Et ensuite ?

- [Les discussions](../chats/)
- Référence : [`bp docs`](../reference/docs/), [`bp folders`](../reference/folders/), [`bp files`](../reference/files/)
