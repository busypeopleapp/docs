---
title: Se connecter avec bp
description: Ouvrir votre espace de travail depuis le terminal, en utiliser plusieurs, et se déconnecter.
sidebar: { order: 3 }
translationOf: '777af7b3ea90'
---

Vous vous connectez une fois. Ensuite, `bp` se souvient de vous, comme votre navigateur.

## Avant de commencer

Il vous faut l’adresse de votre espace de travail, comme `acme.example.com` : elle est dans la barre d’adresse quand vous utilisez l’application web. Voyez [Les espaces de travail et leurs adresses](../../start/workspaces/).

## Se connecter

1. Tapez ceci, avec votre adresse :

    ```sh
    bp auth workspace acme.example.com
    ```

2. Votre navigateur s’ouvre. Connectez-vous-y comme d’habitude : mot de passe, Google, compte de votre organisation, second facteur.
3. La page **Connecter une application BusyPeople** nomme l’espace de travail. Cliquez sur **Ouvrir BusyPeople** : le terminal indique que vous êtes connecté à Acme.

`bp` ne voit jamais votre mot de passe : seul votre navigateur le connaît.

> [!WARNING]
> Cette page s’ouvre alors que vous n’avez rien lancé ? Fermez-la. Quelqu’un essaie peut-être d’utiliser votre compte.

## Sans navigateur sur cet ordinateur

Sur un serveur, ou dans un conteneur, demandez plutôt un lien :

```sh
bp auth workspace acme.example.com --no-browser
```

1. Ouvrez le lien sur n’importe quel appareil, comme votre téléphone, et connectez-vous.
2. Cliquez sur **Afficher le code**. La page montre trois groupes de quatre caractères.
3. Tapez le code entier dans le terminal, tirets compris. Il est valable 10 minutes. Une erreur ? `bp` vous le redemande.

## Vérifier qui vous êtes

```sh
bp auth status
```

```text
Espace de travail: Acme (acme.example.com)
Utilisateur: alice@example.com
Connecté avec: password
Expire: 2027-01-24 05:56:18
```

## Plusieurs espaces de travail

Connectez-vous à chacun. `bp` travaille dans l’espace **courant** : le dernier auquel vous vous êtes connecté, ou celui que vous choisissez.

| Vous voulez                            | Tapez                                                                           |
| -------------------------------------- | ------------------------------------------------------------------------------- |
| Voir vos espaces de travail            | `bp auth list`                                                                  |
| Changer l’espace courant               | `bp auth use acme.example.com`                                                  |
| En utiliser un autre pour une commande | `bp -w club.example.com tasks mine`                                             |
| Lui donner un nom court                | `bp auth workspace club.example.com --alias club`, puis `bp -w club tasks mine` |

## Se déconnecter

```sh
bp auth logout        # l’espace courant
bp auth logout --all  # tous
```

Vous avez perdu l’ordinateur ? Mettez fin à sa session depuis un autre : dans l’application web, [Sessions](../../account/sessions/), ou [avec `bp`](../your-account/#voir-vos-sessions). La session de `bp` porte le nom de l’ordinateur.

## Aller plus loin

- **Combien de temps cela dure :** 31 jours sans utilisation. `bp` prolonge la session quand vous vous en servez : une fois par mois suffit pour rester connecté.
- **Où est gardée la session :** dans le trousseau de votre système. S’il n’y en a pas, dans le dossier `tokens` de `bp`, que vous seul pouvez lire ; `bp` vous le signale.
- **Le nom de l’ordinateur** apparaît dans vos sessions. `bp config set device-name none` cesse de l’envoyer.
- **Les administrateurs d’une instance** se connectent à part à son administration, avec `bp auth instance admin.example.com` : voyez [Administrer une instance](../administer-an-instance/).
- **Dans un script,** utilisez plutôt un jeton : voyez [Utiliser bp dans des scripts](../scripts/#se-connecter-automatiquement).

## Ça ne marche pas

| Vous voyez                                   | Pourquoi, et que faire                                                                             |
| -------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| **non connecté : lancez bp auth workspace…** | Vous n’avez encore aucun espace de travail. Connectez-vous comme ci-dessus.                        |
| **la session de … est terminée**             | Trop de temps sans utilisation, ou quelqu’un y a mis fin ailleurs. Reconnectez-vous.               |
| **Le code est faux ou a expiré**             | Retapez-le, tirets compris. Plus de 10 minutes ont passé ? Rouvrez le lien pour en avoir un autre. |
| **Ce code a expiré**, dans le navigateur     | Plus de 10 minutes ont passé. Recommencez depuis le terminal.                                      |

## Et ensuite ?

- [Taper vos premières commandes](../first-steps/)
