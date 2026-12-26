---
title: Qu’est-ce que BusyPeople ?
description: Ce qu’est BusyPeople, ce que vous pouvez en faire et ce qu’il vous faut pour commencer, expliqué depuis le début.
sidebar: { order: 1 }
translationOf: 'e3454ba79665'
---

BusyPeople est un lieu sur le web où une équipe travaille ensemble. Ses projets, ses documents, ses conversations, ses appels et son agenda sont dans la même application, au lieu d’un outil pour chacun.

Vous l’ouvrez dans votre navigateur, comme n’importe quel site. Il n’y a rien à installer.

> [!TIP]
> Vous venez de recevoir une invitation ? Allez directement à [Activer votre compte](../activate-your-account/), et revenez ici plus tard.

## Ce que vous pouvez faire

| Vous voulez                                        | Vous utilisez   | Ce que c’est                                                                                       |
| -------------------------------------------------- | --------------- | -------------------------------------------------------------------------------------------------- |
| Savoir qui fait quoi, et pour quand                | **Projets**     | Des listes et des tableaux de tâches, chacune avec un responsable et une échéance                  |
| Mettre quelque chose par écrit et le retrouver     | **Documents**   | Des pages que votre équipe écrit ensemble, rangées dans des dossiers : notes, procédures, rapports |
| Poser une question, donner des nouvelles           | **Discussions** | Des conversations écrites, avec une personne, quelques-unes ou tout le monde                       |
| Se parler de vive voix, se voir, montrer son écran | **Appels**      | Des appels audio et vidéo, lancés depuis une discussion ou un événement                            |
| Prévoir une réunion, voir qui est libre            | **Agenda**      | Vos événements, vos invitations et les agendas que votre équipe partage                            |
| Voir ce qui vous attend aujourd’hui                | **Accueil**     | Votre journée sur une page : votre agenda, vos tâches, ce que vous n’avez pas lu                   |

Ces parties se connaissent. Vous pouvez discuter d’une tâche dans une discussion qui lui est propre, lier une page à un projet ou ajouter un appel à une réunion, sans rien recopier d’un outil à l’autre.

## Un exemple

Alice, Karim et Zoé organisent une journée portes ouvertes.

1. Alice crée un **projet** appelé « Portes ouvertes ». Elle y ajoute Karim et Zoé.
2. Ensemble, ils listent les **tâches** : réserver la salle, imprimer les affiches, inviter les voisins. Chaque tâche a un responsable et une date.
3. Zoé écrit le programme dans une **page**. Karim commente un paragraphe, et Zoé le corrige.
4. Une question se pose sur les affiches. Karim la pose dans une **discussion**, et Alice répond depuis son téléphone.
5. Le jeudi, ils se retrouvent dans un **appel**, depuis l’événement qu’Alice a mis dans l’**agenda**.
6. Chaque matin, chacun ouvre l’**Accueil** et voit ce qu’il reste à faire.

## Les mots à connaître

Vous rencontrerez ces mots partout dans l’application et sur ce site.

- **Espace de travail** : le lieu propre à votre équipe, avec ses membres et tout ce qu’ils y font. C’est la première chose dans laquelle vous entrez. Voyez [Espaces de travail et adresses](../workspaces/).
- **Membre** : une personne qui a un compte et appartient à l’espace de travail.
- **Projet** : un travail à mener, avec ses tâches et ses membres.
- **Tâche** : une chose à faire, confiée en général à une personne.
- **Page** : un document de texte, que vous écrivez et lisez dans l’application.
- **Canal** : une conversation autour d’un sujet, ouverte à beaucoup de monde.
- **Administrateur** : une personne qui gère l’espace de travail, et qui par exemple invite les autres. Quand vous êtes bloqué, c’est souvent à elle qu’il faut demander.

Tous les autres mots de l’application, de kanban à sprint, sont expliqués dans le [glossaire](../glossary/).

## Ce qu’il vous faut pour commencer

- **Une invitation.** Un administrateur vous ajoute à l’espace de travail avec votre adresse e-mail. Vous choisissez ensuite votre mot de passe.
- **Un navigateur**, sur un ordinateur, une tablette ou un téléphone.
- **L’adresse de votre espace de travail**, par exemple `acme.example.com`. Elle est dans votre invitation.

BusyPeople existe en français et en anglais : chacun choisit sa langue.

## Les questions qu’on se pose

### Y a-t-il une application pour mon téléphone ou mon ordinateur ?

Pour votre ordinateur, oui : l’[application pour ordinateur](../../apps/desktop/), sur macOS, Windows et Linux, est en bêta. Ceux qui travaillent dans un terminal ont aussi [`bp`](../../cli/what-is-bp/), l’application en ligne de commande.

Pour votre téléphone ou votre tablette, pas encore : ces applications sont en préparation. D’ici là, BusyPeople fonctionne dans leur navigateur. Voyez [les applications](../../apps/overview/).

### Qui peut voir ce que j’écris ?

Cela dépend de l’endroit où vous l’écrivez :

- Les messages directs et les groupes sont **chiffrés de bout en bout** : seules les personnes de la conversation peuvent les lire. Même le serveur qui les transporte ne le peut pas.
- Ce que vous écrivez dans un canal public peut être lu par tous les membres de l’espace de travail.
- Les pages et les projets privés sont vus par les personnes qui y ont accès.

### Où sont mes données ?

Sur le serveur de ceux qui font fonctionner BusyPeople pour vous : votre entreprise, votre association ou un prestataire. BusyPeople est **open source** : son code est public, et chacun peut l’installer sur son propre serveur. Pour savoir où sont vos données, demandez à votre administrateur.

### Mon espace de travail a-t-il tout ce que décrit ce site ?

Peut-être pas. Les administrateurs peuvent désactiver certaines fonctions, comme les agendas ou les discussions privées. Si vous ne voyez pas un menu décrit ici, demandez au vôtre.

## Aller plus loin

- **Licence.** Le code est sous licence MIT : vous pouvez l’utiliser, l’héberger, le modifier et y contribuer, sur [GitHub](https://github.com/busypeopleapp).
- **Licences tierces.** BusyPeople est fait avec des paquets open source : des morceaux de logiciel écrits par d’autres, chacun sous sa propre licence. Pour les voir, cliquez sur **Paramètres**, puis sur **Licences**, dans l’application web ou l’application pour ordinateur. La page liste les paquets de l’application que vous utilisez et de votre serveur, avec leur version et leur licence. Cherchez un paquet ou une licence, filtrez par licence, ou cliquez sur un paquet pour lire le texte complet. Dans un terminal, [`bp licences`](../../cli/reference/licences/) liste ceux de `bp` et de votre serveur.
- **Appels.** Ils sont chiffrés entre votre appareil et le serveur, et non de bout en bout comme les messages privés.
- **Bots et applications d’IA.** Des services peuvent travailler dans un espace de travail par l’intermédiaire d’un bot, et une application d’IA peut agir pour vous si vous l’autorisez. Voyez [Étendre BusyPeople](../../developers/overview/).

## Et ensuite ?

1. [Comprendre les espaces de travail et les adresses](../workspaces/)
2. [Activer votre compte](../activate-your-account/) depuis votre invitation
3. [Faire le tour de l’écran](../tour/)

Vous voulez installer BusyPeople pour votre propre équipe ? Commencez par [le fonctionnement du serveur](../../server/overview/).
