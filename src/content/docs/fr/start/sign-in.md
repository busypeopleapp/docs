---
title: Se connecter
description: Se connecter avec un mot de passe, un compte Google ou d’entreprise et un second facteur, et que faire quand cela échoue.
sidebar: { order: 4 }
translationOf: 'c752896e4581'
---

Se connecter, c’est dire à BusyPeople qui vous êtes, pour qu’il ouvre votre espace de travail, et le compte de personne d’autre.

Ouvrez l’adresse de votre espace de travail, par exemple `https://acme.example.com`. Si vous n’êtes pas connecté, la page **Bienvenue** s’ouvre.

Ce qu’elle montre dépend de votre espace de travail : les administrateurs choisissent les moyens de se connecter. Vous ne verrez peut-être qu’une partie de ceux qui suivent.

## Avec votre mot de passe

1. Tapez votre adresse dans **Adresse email** : celle où vous avez reçu votre invitation.
2. Tapez votre **Mot de passe**.
3. Si l’appareil est à vous, cochez **Rester connecté**. La page dit pour combien de jours.
4. Cliquez sur **Se connecter**.

> [!WARNING]
> Sur un ordinateur que d’autres utilisent, laissez **Rester connecté** décoché, et déconnectez-vous quand vous avez fini : **Paramètres**, puis **Se déconnecter**.

Si une liste **Se connecter avec** apparaît sous votre mot de passe, votre organisation a son propre annuaire de comptes. Laissez-la telle quelle, sauf si votre administrateur vous a dit quoi choisir.

## Avec un compte que vous avez déjà

Sous le formulaire, il peut y avoir des boutons comme **Continuer avec Google**, ou **Se connecter avec** suivi du nom de votre organisation.

1. Cliquez sur le bouton.
2. Connectez-vous sur la page qui s’ouvre, comme vous le faites d’habitude.
3. Vous revenez dans BusyPeople, connecté.

Cela ouvre le compte BusyPeople qui a la même adresse e-mail : vous devez avoir été invité et avoir d’abord [activé votre compte](../activate-your-account/).

**Votre compte Google ou Microsoft a une autre adresse ?** Liez-le une fois :

1. Connectez-vous avec votre mot de passe.
2. Ouvrez **Paramètres**, puis **Sécurité**.
3. Sous **Comptes liés**, cliquez sur **Lier**, avec le nom du service.

## La deuxième étape

Un **second facteur** est une deuxième preuve que c’est bien vous, en plus de votre mot de passe : quelque chose que vous possédez, comme votre téléphone ou une petite clé. C’est comme une carte bancaire, qui demande à la fois la carte et son code. Une personne qui vole votre mot de passe ne peut toujours pas entrer.

Si vous en avez ajouté un à votre compte, BusyPeople le demande après votre mot de passe.

| Ce que vous utilisez                                 | Que faire                                                                                                                                  |
| ---------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ |
| **Une clé de sécurité ou une clé d’accès** (passkey) | Cliquez sur **Utiliser votre clé de sécurité**, puis suivez votre navigateur : touchez la clé, ou utilisez votre empreinte ou votre visage |
| **Une application d’authentification**               | Ouvrez l’application sur votre téléphone, et tapez le code à 6 chiffres qu’elle affiche. Il change toutes les 30 secondes                  |
| **Un code de récupération**                          | Vous n’avez ni votre téléphone ni votre clé : cliquez sur **Utiliser un code de récupération**, et tapez l’un de ceux que vous avez gardés |

Cochez **Faire confiance à ce navigateur**, quand c’est proposé, pour que cette étape ne vous soit plus demandée sur cet appareil pendant quelques jours. Ne le faites que sur un appareil à vous.

Vous avez cinq minutes et cinq essais. Ensuite, reprenez la connexion depuis le début.

> [!NOTE]
> Votre espace de travail peut exiger un second facteur. Si vous n’en avez pas, la page **Ajouter un second facteur** s’ouvre quand vous vous connectez : ajoutez une application d’authentification ou une clé de sécurité pour continuer. Gardez ensuite vos codes de récupération en lieu sûr : c’est par eux que vous entrerez si vous perdez votre téléphone.

## Essayez vous-même

Protégez votre compte avec une application d’authentification. Il vous faut votre téléphone, avec une application comme Google Authenticator, Microsoft Authenticator ou 1Password.

1. Dans BusyPeople, ouvrez **Paramètres**, puis **Sécurité**.
2. Sous **Seconds facteurs**, cliquez sur **Ajouter une application d’authentification**. BusyPeople peut d’abord vous demander de confirmer que c’est bien vous.
3. Dans l’application de votre téléphone, scannez le QR code affiché à l’écran.
4. Tapez le code que montre votre téléphone dans **Code affiché par l’application**, et cliquez sur **Ajouter l’application**.
5. BusyPeople affiche vos **codes de récupération**. Gardez-les ailleurs que sur votre téléphone, puis cliquez sur **Je les ai enregistrés**.

C’est réussi si l’application est maintenant dans la liste de vos seconds facteurs. À votre prochaine connexion, BusyPeople demande un code. Pour revenir en arrière, cliquez sur **Retirer** à côté d’elle.

## Aller plus loin

- **Combien de temps vous restez connecté.** Avec **Rester connecté**, vous êtes déconnecté après 31 jours sans ouvrir BusyPeople. Sans cela, une heure après avoir cessé de l’utiliser. Les administrateurs de votre instance peuvent changer ces deux durées.
- **Codes de récupération.** Vous en recevez dix, et chacun sert une fois. **Sécurité** montre combien il en reste, et en crée de nouveaux : les anciens cessent alors de fonctionner.
- **Navigateurs de confiance.** 30 jours, sauf si les administrateurs de votre espace de travail ont changé cette durée ou l’ont désactivée. La liste est dans **Sécurité**, où **Oublier** en retire un. Pour en savoir plus, voyez [Protéger votre compte](../../account/protect-your-account/).
- **Clés de sécurité et clés d’accès.** Une même clé fonctionne dans tous les espaces de travail de l’instance.
- **Vos sessions.** **Sécurité** liste aussi tous les endroits où vous êtes connecté. Déconnectez un appareil que vous ne reconnaissez pas, puis changez votre mot de passe. Voyez [Voir où vous êtes connecté](../../account/sessions/).

## Vous n’arrivez pas à vous connecter

| Ce que dit la page                                                                     | Ce que cela veut dire, et que faire                                                                                               |
| -------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------- |
| Votre adresse ou votre mot de passe est refusé                                         | Vérifiez l’adresse et les majuscules. Ensuite, [récupérez votre mot de passe](../recover-your-password/)                          |
| « Votre compte n’est pas encore activé. »                                              | Vous n’avez pas encore choisi de mot de passe : ouvrez le lien de [votre invitation](../activate-your-account/)                   |
| « Trop de tentatives. »                                                                | Attendez le temps indiqué, puis réessayez                                                                                         |
| « Cet espace de travail vous connecte avec son fournisseur d’identité. »               | Les mots de passe sont désactivés ici : utilisez le bouton **Se connecter avec** de votre organisation                            |
| « Votre adresse e-mail n’est pas dans un domaine que cet espace de travail autorise. » | L’espace de travail n’accepte que certaines adresses, souvent celles de l’entreprise : demandez à un administrateur               |
| « Aucun compte ici n’utilise ce compte … »                                             | Vous n’avez pas été invité avec cette adresse. Connectez-vous avec votre mot de passe, et liez le compte comme expliqué plus haut |
| « Cet espace de travail ne propose encore aucun moyen de se connecter. »               | Cela ne vient pas de vous : prévenez un administrateur                                                                            |

Vous avez perdu à la fois votre second facteur et vos codes de récupération ? Demandez à un administrateur de l’instance : il peut réinitialiser vos seconds facteurs.

## Et ensuite ?

- [Faire le tour de l’écran](../tour/)
- [Récupérer un mot de passe perdu](../recover-your-password/)
- [Vous n’arrivez pas à vous connecter](../../fix/cannot-sign-in/), pas à pas
