---
title: Importer et exporter une page
description: Faire d’une page un PDF, un fichier Word ou une page web, et faire entrer un texte existant dans BusyPeople.
sidebar: { order: 9 }
translationOf: 'aaba77c92614'
---

Imprimez une page, envoyez-la à une personne qui n’utilise pas BusyPeople, ou faites entrer un texte écrit ailleurs.

## Exporter : quel format ?

**Exporter**, c’est faire un fichier à partir de la page. La page reste où elle est, et le fichier ne change plus : c’est une photo de la page à ce moment-là.

| Format       | Choisissez-le pour…                                                |
| ------------ | ------------------------------------------------------------------ |
| **PDF**      | Imprimer, ou envoyer un texte qui ne doit pas être changé          |
| **Word**     | Laisser quelqu’un le modifier dans Word, ou un programme semblable |
| **HTML**     | L’ouvrir dans un navigateur, comme une page web                    |
| **Markdown** | L’utiliser dans un autre outil, ou le réimporter dans BusyPeople   |

**Markdown** est une façon d’écrire des titres et des listes avec des signes ordinaires, comme `#` et `-`. Beaucoup d’outils d’écriture savent le lire.

## Exporter une page

Toute personne qui peut voir une page peut l’exporter, sauf si les exports sont désactivés dans l’espace de travail.

1. Ouvrez le menu **⋯** de la page, et choisissez **Exporter…**.
2. Choisissez le **Format**.
3. Si vous voulez :
    - **Inclure ses commentaires** les ajoute à la fin ;
    - **Commencer par une table des matières** met d’abord la liste des titres ;
    - **Papier**, pour PDF et Word : **A4** ou **Lettre US**.
4. Cliquez sur **Télécharger**.

La flèche à côté de **Télécharger** propose **Ouvrir dans un nouvel onglet** : pratique pour imprimer tout de suite. Elle n’est pas là pour Word.

> [!WARNING]
> Un fichier envoyé peut être transmis à n’importe qui. Pour une page qui va changer, ou que vous voudrez peut-être reprendre, [invitez plutôt la personne](../invite-someone-external/).

## Importer un texte

**Importer**, c’est l’inverse : BusyPeople crée une page à partir d’un fichier ou d’un texte que vous collez.

1. Dans **Documents**, ouvrez le menu **⋯** en haut, ou celui d’un dossier, et choisissez **Importer une page…**.
2. Sous **Fichier**, choisissez un fichier qui finit par `.md` (Markdown) ou `.html` (page web). Ou, sous **Coller**, collez le texte.
3. Tapez un **Nom**, ou laissez-le vide : le premier titre devient le nom.
4. Cliquez sur **Importer**. La page s’ouvre.

**Depuis Word ou Google Docs** : enregistrez d’abord votre texte en page web (HTML) ou en Markdown. Pour un texte court, copiez-le et collez-le directement dans une nouvelle page.

**Les images ne sont pas importées** : elles deviennent des liens. Ajoutez-les de nouveau dans la page avec `/`, puis **Fichier ou image**.

## Un exemple

L’imprimeur demande le programme. Zoé exporte « Programme de la journée » en **PDF**, sur papier **A4**, et l’envoie par e-mail. Pour le traiteur, qui doit y ajouter le menu, elle l’exporte en **Word**.

## Essayez vous-même

1. Cliquez sur **⋯**, en haut de **Documents**, puis sur **Importer une page…**, puis sur **Coller**.
2. Collez ceci :

    ```text
    # Crêpes

    - 3 œufs
    - 250 g de farine

    **Laisser reposer** une heure.
    ```

3. Cliquez sur **Importer**.

La page « Crêpes » s’ouvre, avec une liste et des mots en gras. Exportez-la en PDF pour voir le résultat sur le papier, puis mettez-la à la corbeille.

## Aller plus loin

- **Limites** : un import va jusqu’à 1 Mo. Un export va jusqu’à 50 Mo, sauf si votre administrateur a choisi une autre limite.
- **Ce qu’un import garde** : les titres (trois niveaux), les listes, les listes à cocher, les tableaux, les citations, les liens, le code, les diagrammes Mermaid, le gras, l’italique, le souligné et le barré.
- **Aller et retour** : une page exportée en Markdown et importée dans le même espace de travail garde aussi ses encadrés, ses sections repliables, ses formules, ses fichiers et ses liens vers des tâches. Les colonnes, les couleurs des cellules et les rappels des dates ne sont pas gardés.
- **Une page à la fois** : un dossier ne s’exporte pas d’un coup.
- **Le PDF** dépend de votre instance : si elle ne sait pas en faire, ce format n’est pas proposé.

## Ça ne marche pas

| Vous voyez                                                              | Pourquoi, et que faire                                                                                     |
| ----------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- |
| Pas de **Exporter…** ou de **Importer une page…** dans le menu          | C’est désactivé dans votre espace de travail, ou, pour importer, vous ne pouvez rien ajouter à ce dossier. |
| « Le fichier dépasse 1 Mo : découpez-le, puis importez chaque partie. » | Coupez votre texte en plusieurs fichiers.                                                                  |
| « Choisissez un fichier Markdown (.md) ou HTML (.html). »               | Enregistrez d’abord votre texte dans l’un de ces formats.                                                  |
| « Ses images sont devenues des liens… »                                 | C’est normal : ajoutez de nouveau les images dans la page.                                                 |
| « Le nouvel onglet a été bloqué… »                                      | Autorisez les fenêtres pop-up pour BusyPeople dans votre navigateur, ou cliquez sur **Télécharger**.       |
| « Cet export dépasse les… »                                             | Laissez les commentaires de côté, ou choisissez un autre format.                                           |

## Et ensuite ?

- [Inviter une personne externe sur une page](../invite-someone-external/)
- [Écrire une page](../write-a-page/)
