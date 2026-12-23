---
title: Configurer le chiffrement, et ne pas perdre vos messages
description: Préparer votre navigateur pour les discussions privées, ajouter vos autres appareils, faire une sauvegarde, et savoir que faire si vous en perdez un.
sidebar: { order: 8 }
translationOf: 'b38420ba0f3c'
---

Lisez et écrivez dans vos discussions privées sur tous vos appareils, sans jamais les perdre.

## Qu’est-ce que le chiffrement de bout en bout ?

**Chiffrer**, c’est transformer un texte en quelque chose d’illisible, que seule la bonne clé peut remettre en clair. Avec le chiffrement **de bout en bout**, les clés ne sont que sur les appareils des personnes qui se parlent. BusyPeople transporte les messages sans pouvoir les lire, comme la poste transporte une lettre cachetée.

Il protège :

| Chiffré                                                    | Pas chiffré ainsi                                              |
| ---------------------------------------------------------- | -------------------------------------------------------------- |
| Les messages directs, les groupes et les canaux **privés** | Les canaux **publics** et **fermés**, et les sujets des tâches |
| Leurs fichiers et leurs messages vocaux                    | Les appels, même lancés depuis une discussion privée           |

Il n’y a rien à faire à chaque message. Vous préparez seulement chaque appareil, une fois.

**Vos clés sont sous votre responsabilité.** Personne d’autre ne les a : ni votre administrateur, ni les personnes qui gèrent le serveur. Si vous les perdez toutes, personne ne pourra ouvrir vos anciens messages à votre place. Cette page vous aide à l’éviter, en trois étapes :

1. **Configurer** le chiffrement sur votre premier appareil.
2. **Sauvegarder** vos clés : faites-le le jour même.
3. **Ajouter** vos autres appareils.

## 1. Configurer votre premier appareil

1. Ouvrez **Paramètres** dans la barre d’icônes, puis **Chiffrement**.
2. Sous **Nom de cet appareil**, gardez le nom proposé, ou écrivez-en un que vous reconnaîtrez : « Ordinateur du bureau ».
3. Cliquez sur **Configurer**.

La page dit maintenant **Le chiffrement est configuré**. Vous pouvez écrire aux autres, et ils peuvent vous écrire. Ce navigateur est prêt pour tous vos espaces de travail de la même instance.

![La page Chiffrement : le chiffrement est configuré, la sauvegarde des clés est faite, et la liste montre trois appareils, avec un bouton pour révoquer les autres.](../../../../assets/screenshots/fr/chats/encryption-light.webp)
![La page Chiffrement : le chiffrement est configuré, la sauvegarde des clés est faite, et la liste montre trois appareils, avec un bouton pour révoquer les autres.](../../../../assets/screenshots/fr/chats/encryption-dark.webp)

## 2. Faire une sauvegarde

Une **sauvegarde des clés** est une copie de vos clés, gardée sur le serveur dans un coffre que vous seul pouvez ouvrir. Vous en aurez besoin le jour où vous n’aurez plus aucun appareil : ordinateur en panne, téléphone perdu, navigateur vidé.

1. Sur la même page, sous **Sauvegarde des clés**, cliquez sur **Configurer une sauvegarde**.
2. Choisissez un **mot de passe maître**, et tapez-le deux fois. Il doit être long : plusieurs mots à la suite conviennent bien. Ce n’est pas le mot de passe avec lequel vous vous connectez.
3. Cliquez sur **Continuer**. Votre **clé de récupération** apparaît. Elle ouvre la sauvegarde si vous oubliez le mot de passe maître.
4. Copiez-la ou cliquez sur **Télécharger**, et gardez-la à l’écart de vos appareils : dans un gestionnaire de mots de passe, ou sur papier dans un tiroir.
5. Cochez **J’ai enregistré ma clé de récupération**, et cliquez sur **Terminé**.

> [!WARNING]
> La clé de récupération n’est affichée qu’une fois, et personne ne peut réinitialiser le mot de passe maître. Si vous perdez les deux, la sauvegarde ne peut plus être ouverte.

Ensuite, vos clés sont sauvegardées au fur et à mesure. Si vous aviez déjà plusieurs appareils, ouvrez la sauvegarde sur chacun des autres : sous **Sauvegarde des clés**, tapez le mot de passe maître et cliquez sur **Ouvrir la sauvegarde**.

## 3. Ajouter un autre appareil

Vous avez les deux appareils devant vous, par exemple l’ordinateur du bureau (déjà configuré) et votre portable (nouveau).

1. **Sur le nouveau,** ouvrez **Paramètres**, **Chiffrement**. Sous **Lier cet appareil**, cliquez sur **Afficher un code de liaison**. Un code carré, un long texte et des chiffres apparaissent.
2. **Sur le premier,** ouvrez la même page, et cliquez sur **Ajouter un appareil**.
3. Scannez le code carré avec la caméra, ou ouvrez **Coller le code** et collez le long texte.
4. **Comparez les chiffres** des deux écrans. S’ils sont identiques, cliquez sur **Les chiffres correspondent, l’ajouter**. S’ils diffèrent, cliquez sur **Annuler** : quelqu’un essaie peut-être de lire vos messages.

Le nouvel appareil termine tout seul en quelques secondes. Le code est valable 10 minutes. Ensuite, affichez-en un nouveau.

Le nouvel appareil doit encore être ajouté à chaque conversation. Cela se fait tout seul, quand un autre membre, ou un autre de vos appareils, est en ligne.

### Garder vos anciens messages

**Avec une [sauvegarde des clés](#2-faire-une-sauvegarde), un appareil ajouté ainsi lit aussi les messages précédents.** Il n’a pas besoin de mot de passe : votre premier appareil lui donne ce qui ouvre la sauvegarde.

**Sans sauvegarde,** il lit seulement les messages envoyés à partir de maintenant. Pour les précédents, il affiche « Envoyé avant que cet appareil ne rejoigne la discussion : il ne peut pas être lu ici. » Vous pouvez toujours les lire sur vos autres appareils. Faites donc la sauvegarde d’abord, puis ajoutez l’appareil.

## Vous n’avez plus aucun appareil

Si vous avez fait une sauvegarde :

1. Sur le nouvel appareil, connectez-vous, et ouvrez **Paramètres**, **Chiffrement**.
2. Sous **Restaurer depuis votre sauvegarde**, choisissez **Mon mot de passe maître** ou **Ma clé de récupération**, et tapez-le.
3. Cliquez sur **Restaurer**.

Vos discussions privées et leurs anciens messages sont de retour. Vous pouvez écrire dans chacune dès qu’un autre membre est en ligne.

**Si vous n’avez pas de sauvegarde,** cliquez sur **Créer une nouvelle identité**, sous **Repartir de zéro**. Vous pouvez de nouveau utiliser les discussions privées, mais les anciens messages ne peuvent plus être lus. Les personnes qui vous ont [vérifié](../verify-someone/) devront recommencer.

## Vous avez perdu un appareil, ou ne l’utilisez plus

1. Sur un autre appareil, ouvrez **Paramètres**, **Chiffrement**. Trouvez-le sous **Vos appareils**.
2. Cliquez sur **Révoquer**. Il ne recevra plus les nouveaux messages.
3. Dites pourquoi :
    - **Je ne l’utilise plus :** l’appareil est retiré de la liste. C’est tout.
    - **Il a été perdu ou volé :** BusyPeople vous crée aussi une nouvelle identité, pour que personne ne puisse se servir de l’ancienne. Vous liez ensuite de nouveau vos autres appareils, et les personnes qui vous ont vérifié recommencent.

## Un exemple

Zoé configure le chiffrement sur l’ordinateur du bureau, et fait une sauvegarde. Elle range la clé de récupération dans son gestionnaire de mots de passe. Le soir, elle ajoute son portable avec le code. Un mois plus tard, l’ordinateur du bureau tombe en panne, et le portable est en réparation. Elle emprunte un ordinateur, restaure la sauvegarde avec son mot de passe maître, et retrouve le groupe « Organisation » comme elle l’avait laissé. Quand elle rend l’ordinateur, elle le révoque.

## Essayez vous-même

Vérifiez que vous êtes prêt pour un mauvais jour :

1. Ouvrez **Paramètres**, **Chiffrement**.
2. **Sauvegarde des clés** doit dire « Vos clés sont sauvegardées, chiffrées ». Sinon, faites la sauvegarde maintenant.
3. Retrouvez votre clé de récupération là où vous l’avez rangée. Si vous n’y arrivez pas, cliquez sur **Créer une nouvelle clé de récupération** : l’ancienne cesse de fonctionner.
4. Sous **Vos appareils**, vérifiez que vous les connaissez tous.

## Aller plus loin

- **Un navigateur compte pour un appareil.** Chrome et Firefox sur le même ordinateur font deux appareils. Vous pouvez en avoir 20.
- **Effacer les données du site** dans votre navigateur supprime les clés de cet appareil. Se reconnecter ne suffit pas : liez-le, ou restaurez la sauvegarde.
- **La navigation privée** ne convient pas aux discussions privées : certains navigateurs y bloquent ce dont le chiffrement a besoin, et tous oublient tout à la fermeture.
- **Quand vous ajoutez ou retirez un appareil,** ou restaurez votre compte, une ligne le dit dans vos discussions privées. Les autres peuvent ainsi remarquer quelque chose d’étrange.
- **« Non signé par vous »**, à côté d’un appareil, veut dire que vous ne l’avez jamais ajouté. Révoquez-le.
- **Votre administrateur peut** désactiver les discussions privées, ou refuser que celles d’un espace de travail soient restaurées depuis une sauvegarde. La page vous dit alors que leur historique reste illisible sur l’appareil restauré.
- **Votre administrateur ne peut pas** lire vos discussions privées, ni vous rendre vos clés.
- **Sous le capot :** les conversations utilisent le protocole standard MLS (Messaging Layer Security).

## Ça ne marche pas

| Vous voyez                                                                              | Pourquoi, et que faire                                                                                                                               |
| --------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| « Ce navigateur ne peut pas chiffrer »                                                  | Il est trop ancien, ou en navigation privée. Prenez-en un autre.                                                                                     |
| « La liaison n’a pas abouti. »                                                          | Le code a expiré. Cliquez de nouveau sur **Afficher un code de liaison**.                                                                            |
| « Ce code ne peut pas être utilisé. Affichez-en un nouveau. »                           | Le code a déjà servi, date de plus de 10 minutes, ou a été mal copié.                                                                                |
| « Trop faible pour un mot de passe maître… »                                            | Allongez-le : quatre ou cinq mots sans rapport, par exemple.                                                                                         |
| « Ce mot de passe maître n’ouvre pas la sauvegarde. »                                   | Vérifiez les majuscules. Si vous l’avez oublié, choisissez **Ma clé de récupération**.                                                               |
| « Cet appareil pourra écrire une fois qu’un appareil d’un autre membre l’aura ajouté… » | Attendez qu’une personne de la conversation soit en ligne, ou ouvrez BusyPeople sur un autre de vos appareils.                                       |
| « Cet appareil a été révoqué »                                                          | Vous, ou quelqu’un qui utilise votre compte, l’avez révoqué. Si c’est vous, cliquez sur **L’ajouter de nouveau**. Sinon, changez votre mot de passe. |

## Et ensuite ?

- [Vérifier l’identité de quelqu’un](../verify-someone/)
- [Messages directs et groupes](../direct-messages-and-groups/)
- [Vous ne pouvez pas lire des messages privés](../../fix/unreadable-messages/)
