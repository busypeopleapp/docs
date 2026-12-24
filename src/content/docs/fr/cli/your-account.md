---
title: Votre compte avec bp
description: Votre profil, votre mot de passe, votre second facteur, vos sessions et une copie de vos données, depuis le terminal.
sidebar: { order: 11 }
translationOf: '21bc4a78af97'
---

```sh
bp me
```

Cela montre votre profil dans l’espace de travail : nom, e-mail, rôle, poste, langue, fuseau horaire.

## Modifier votre profil

```sh
bp me update --position "Responsable des événements" --timezone Europe/Paris
bp me update --locale fr_FR
bp me picture set moi.jpg
```

- Le **poste** est celui de cet espace de travail. La langue et le fuseau horaire vous suivent partout.
- La langue est celle des e-mails que vous recevez. Celle de `bp` se règle [à part](../preferences/#la-langue).
- La **photo** doit être carrée, de 128 à 2048 pixels de côté, et peser 5 Mo au plus.
- Votre **nom** est changé par un administrateur de l’espace.

## Voir vos sessions

```sh
bp -n me sessions list
bp me sessions end <session>
bp me sessions end-others
```

Une **session** est un appareil ou un navigateur où vous êtes connecté. Remplacez `<session>` par son identifiant, dans la première colonne. L’appareil est déconnecté aussitôt. `end-others` met fin à toutes les sessions sauf celle-ci, dans tous les espaces de travail.

## Mot de passe et second facteur

```sh
bp me password              # demande l’actuel, puis le nouveau
bp me mfa list              # vos seconds facteurs
bp me mfa totp              # ajouter une application d’authentification : scannez le code avec elle
bp me mfa recovery-codes    # de nouveaux codes de récupération, affichés une seule fois
```

Un **second facteur** demande une preuve en plus de votre mot de passe, comme un code sur votre téléphone : voyez [Protéger votre compte](../../account/protect-your-account/). Une clé de sécurité ou une clé d’accès s’ajoute dans l’application web : il faut un navigateur.

Changer de mot de passe met fin à vos autres sessions, sauf si vous ajoutez `--keep-sessions`.

> [!NOTE]
> Avant un changement sensible, `bp` vous demande de confirmer que c’est bien vous : mot de passe, code ou navigateur. Il vous laisse ensuite tranquille pendant cinq minutes.

## Les applications qui agissent pour vous

```sh
bp me apps list
bp me apps calls Assistant        # ce qu’elle a fait
bp me apps disconnect Assistant   # elle perd son accès aussitôt
```

Ce sont les [applications d’IA](../../account/connected-apps/) que vous avez connectées.

## Une copie de vos données

```sh
bp me export create
bp me export download --output ~/Desktop
```

La première commande demande la copie. Un e-mail et une notification vous disent quand elle est prête, en général en quelques minutes. La seconde la télécharge : un fichier ZIP avec votre profil, vos messages, vos tâches, vos pages et vos fichiers. Vous pouvez en demander une par heure, et elle est gardée 7 jours. Voyez [Vos données](../../account/your-data/).

> [!CAUTION]
> `bp me erase` vous fait quitter l’espace de travail pour de bon et y efface vos données. Il demande deux fois, car c’est irréversible.

## Aller plus loin

- **Connexion avec un autre compte :** `bp me identities list` montre les comptes Google, Microsoft ou autres liés au vôtre, et `unlink` en retire un. Vous ne pouvez pas retirer votre dernier moyen de vous connecter.
- **Vos premiers pas :** `bp me setup` montre ce qu’il reste de la liste **Pour bien démarrer**.
- **Vos appareils chiffrés** sont dans [Les discussions privées](../private-chats/).

## Et ensuite ?

- [Les préférences de bp](../preferences/)
- Référence : [`bp me`](../reference/me/)
