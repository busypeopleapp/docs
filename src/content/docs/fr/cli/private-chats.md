---
title: Les discussions privées avec bp
description: Laisser le terminal lire vos messages directs, vos groupes et vos canaux privés, qui sont chiffrés.
sidebar: { order: 9 }
translationOf: '6b7d1663f10e'
---

Les discussions directes, les groupes et les canaux privés sont **chiffrés de bout en bout** : seuls les appareils des personnes de la discussion peuvent les lire, pas le serveur. Pensez à une lettre dans une boîte fermée, dont chaque appareil a sa propre clé. En savoir plus : [Le chiffrement](../../chats/encryption/).

Pour `bp`, votre ordinateur est un nouvel appareil : il lui faut sa clé, une fois. Avant cela, vous voyez **un message chiffré, que cette machine ne peut pas lire**.

## Ajouter cet ordinateur à vos appareils

D’abord, regardez où vous en êtes :

```sh
bp e2ee status
```

| Votre situation                                                                   | Que faire                                           |
| --------------------------------------------------------------------------------- | --------------------------------------------------- |
| Vous lisez vos discussions privées dans l’application web                         | [Lier cet ordinateur](#lier-cet-ordinateur)         |
| Aucun autre appareil sous la main, mais vous connaissez votre mot de passe maître | [Ouvrir votre sauvegarde](#ouvrir-votre-sauvegarde) |
| Vous n’avez jamais configuré le chiffrement                                       | [Le configurer](#configurer-le-chiffrement)         |

### Lier cet ordinateur

1. Tapez `bp e2ee link`. Un code apparaît.
2. Dans l’application web, ouvrez **Paramètres**, **Chiffrement**, et cliquez sur **Ajouter un appareil**. Scannez le code, ou ouvrez **Coller le code** et collez-le.
3. Comparez les chiffres des deux écrans. S’ils sont identiques, cliquez sur **Les chiffres correspondent, l’ajouter**. Vous avez 10 minutes.

### Ouvrir votre sauvegarde

Tapez `bp e2ee restore`, puis votre mot de passe maître. Vous avez plutôt la clé de récupération ? Ajoutez `--recovery-key`. Vos anciens messages reviennent aussi.

### Configurer le chiffrement

Tapez `bp e2ee setup`. Choisissez un **mot de passe maître**, puis notez la **clé de récupération** : elle n’est affichée qu’une fois. L’un ou l’autre fait revenir vos messages si vous perdez vos appareils. Personne ne peut vous les redonner, pas même un administrateur.

## Lire et écrire

Ensuite, les discussions privées fonctionnent comme les autres :

```sh
bp chat @karim@example.com
bp messages send @karim@example.com "Rendez-vous à la salle"
bp chats dm zoe@example.com                                   # une nouvelle discussion directe
bp chats group karim@example.com zoe@example.com --name Organisation
```

Juste après l’ajout de l’ordinateur, `bp` peut dire qu’il **n’est pas encore dans le chiffrement de ce chat**. L’application d’un membre de la discussion l’y fait entrer, la prochaine fois qu’elle est ouverte. Réessayez un peu plus tard.

## Vérifier que vous parlez à la bonne personne

```sh
bp e2ee verify karim@example.com
```

Il montre un **code de sécurité** de douze groupes de chiffres. Karim en voit un aussi dans son application. Comparez-les face à face, ou pendant un appel : s’ils sont identiques, personne ne s’interpose entre vous.

## Aller plus loin

- **Vos appareils :** `bp e2ee devices list`. On vous a volé un ordinateur ? `bp e2ee devices remove`, puis [mettez fin à sa session](../your-account/#voir-vos-sessions) : il ne lit plus ce qui est nouveau, mais garde ce qu’il avait lu.
- **Votre sauvegarde :** `bp e2ee backup status`, `password` pour changer le mot de passe maître, `recovery-key` pour obtenir une nouvelle clé de récupération.
- **Sans trousseau,** sur un serveur par exemple, `bp` vous demande de choisir une phrase secrète qui protège les clés de cette machine. `bp e2ee unlock` la demande une seule fois, jusqu’à ce que vous fermiez la session du système. Dans un script, donnez-la dans `BP_E2EE_PASSPHRASE`.
- **Vous avez tout perdu ?** `bp e2ee reset` recommence avec une nouvelle identité. Les anciens messages ne peuvent plus être lus, et vos autres appareils sont retirés.
- **Votre espace de travail peut refuser** les discussions privées, ou leur récupération : `bp workspace encryption get` vous le dit.

## Et ensuite ?

- [Le chiffrement](../../chats/encryption/)
- Référence : [`bp e2ee`](../reference/e2ee/)
