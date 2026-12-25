---
# Written by `pnpm commands` from the help of bp: don’t edit it.
title: 'bp admin'
description: 'Administrer une instance : ses espaces de travail, ses utilisateurs, ses forfaits, ses stockages, ses réglages et les serveurs de ses appels.'
editUrl: false
sidebar: { order: 32 }
translationOf: 'c86af42f9d83'
---

Administrer une instance : ses espaces de travail, ses utilisateurs, ses forfaits, ses stockages, ses réglages et les serveurs de ses appels.

En plus court : `bp adm`.

Pour les administrateurs de l’instance, connectés avec `bp auth instance`. Agit sur l’instance de l’espace de travail courant, ou sur celle de `--workspace`, donnée par son hôte d’administration : bp `-w` admin.example.com admin. Les admins d’un espace de travail le gèrent avec `bp workspace` et bp members.

| Commande                                                                    | Rôle                                                                                                           |
| --------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| [`bp admin workspaces`](#bp-admin-workspaces)                               | Les espaces de travail de l’instance : les créer, les modifier, les supprimer, et gérer leurs membres          |
| [`bp admin workspaces list`](#bp-admin-workspaces-list)                     | Lister les espaces de travail en service, par slug                                                             |
| [`bp admin workspaces show`](#bp-admin-workspaces-show)                     | Afficher un espace de travail, en service ou supprimé                                                          |
| [`bp admin workspaces create`](#bp-admin-workspaces-create)                 | Créer un espace de travail                                                                                     |
| [`bp admin workspaces update`](#bp-admin-workspaces-update)                 | Modifier un espace de travail : son nom, son adresse, sa langue, son forfait, ce que ses membres peuvent faire |
| [`bp admin workspaces delete`](#bp-admin-workspaces-delete)                 | Supprimer des espaces de travail, qui restent un temps restaurables                                            |
| [`bp admin workspaces restore`](#bp-admin-workspaces-restore)               | Restaurer des espaces de travail supprimés                                                                     |
| [`bp admin workspaces members`](#bp-admin-workspaces-members)               | Lister les membres d’un espace de travail, en ajouter, les réinviter et en retirer                             |
| [`bp admin workspaces members list`](#bp-admin-workspaces-members-list)     | Lister les membres d’un espace de travail, par e-mail                                                          |
| [`bp admin workspaces members add`](#bp-admin-workspaces-members-add)       | Ajouter un utilisateur de l’instance à un espace de travail                                                    |
| [`bp admin workspaces members resend`](#bp-admin-workspaces-members-resend) | Renvoyer l’invitation de membres qui n’ont jamais choisi de mot de passe                                       |
| [`bp admin workspaces members remove`](#bp-admin-workspaces-members-remove) | Retirer des membres d’un espace de travail                                                                     |
| [`bp admin workspaces admins`](#bp-admin-workspaces-admins)                 | Nommer des membres admins d’un espace de travail, ou leur retirer ce rôle                                      |
| [`bp admin workspaces admins grant`](#bp-admin-workspaces-admins-grant)     | Nommer des membres admins d’un espace de travail                                                               |
| [`bp admin workspaces admins revoke`](#bp-admin-workspaces-admins-revoke)   | Retirer le rôle d’admin à des membres                                                                          |
| [`bp admin workspaces erase-member`](#bp-admin-workspaces-erase-member)     | Retirer un membre d’un espace de travail pour de bon, et en effacer ses données                                |
| [`bp admin workspaces export-member`](#bp-admin-workspaces-export-member)   | Exporter les données d’un membre d’un espace de travail                                                        |
| [`bp admin users`](#bp-admin-users)                                         | Les utilisateurs de l’instance : leurs comptes, noms, sessions et espaces de travail                           |
| [`bp admin users list`](#bp-admin-users-list)                               | Lister les utilisateurs de l’instance, par e-mail                                                              |
| [`bp admin users show`](#bp-admin-users-show)                               | Afficher un utilisateur : son compte, et son nom dans chaque espace de travail                                 |
| [`bp admin users create`](#bp-admin-users-create)                           | Créer un utilisateur, dans un ou plusieurs espaces de travail, et l’inviter                                    |
| [`bp admin users update`](#bp-admin-users-update)                           | Modifier le compte d’un utilisateur : désactivé ou non, admin de l’instance ou non, langue, fuseau horaire     |
| [`bp admin users names`](#bp-admin-users-names)                             | Changer le nom d’un utilisateur dans un espace de travail, ou dans l’instance                                  |
| [`bp admin users sign-out`](#bp-admin-users-sign-out)                       | Terminer les sessions d’utilisateurs, dans tous les espaces de travail                                         |
| [`bp admin users reset-mfa`](#bp-admin-users-reset-mfa)                     | Retirer les seconds facteurs d’utilisateurs qui les ont perdus                                                 |
| [`bp admin users workspaces`](#bp-admin-users-workspaces)                   | Lister les espaces de travail d’un utilisateur                                                                 |
| [`bp admin plans`](#bp-admin-plans)                                         | Les forfaits de l’instance : ce que peuvent utiliser les espaces de travail qui en ont un                      |
| [`bp admin plans list`](#bp-admin-plans-list)                               | Lister les forfaits, par nom                                                                                   |
| [`bp admin plans show`](#bp-admin-plans-show)                               | Afficher un forfait : ses limites et ses fonctionnalités                                                       |
| [`bp admin plans create`](#bp-admin-plans-create)                           | Créer un forfait                                                                                               |
| [`bp admin plans update`](#bp-admin-plans-update)                           | Modifier un forfait, y compris pour les espaces de travail qui l’ont                                           |
| [`bp admin plans delete`](#bp-admin-plans-delete)                           | Supprimer des forfaits                                                                                         |
| [`bp admin plans features`](#bp-admin-plans-features)                       | Lister les fonctionnalités qu’un forfait peut inclure                                                          |
| [`bp admin plans limits`](#bp-admin-plans-limits)                           | Lister les paramètres des espaces de travail qu’un forfait peut limiter                                        |
| [`bp admin settings`](#bp-admin-settings)                                   | Les paramètres de l’instance : les lire et les modifier                                                        |
| [`bp admin settings list`](#bp-admin-settings-list)                         | Lister les paramètres par clé, avec leurs valeurs                                                              |
| [`bp admin settings get`](#bp-admin-settings-get)                           | Afficher un réglage : sa valeur, ce qu’il fait et ce qu’il prend                                               |
| [`bp admin settings set`](#bp-admin-settings-set)                           | Modifier un réglage, ou lui rendre sa valeur par défaut                                                        |
| [`bp admin storages`](#bp-admin-storages)                                   | Les stockages de l’instance : là où sont gardés les fichiers des espaces de travail                            |
| [`bp admin storages list`](#bp-admin-storages-list)                         | Lister les stockages, par nom                                                                                  |
| [`bp admin storages show`](#bp-admin-storages-show)                         | Afficher un stockage et ses paramètres                                                                         |
| [`bp admin storages create`](#bp-admin-storages-create)                     | Créer un stockage                                                                                              |
| [`bp admin storages validate`](#bp-admin-storages-validate)                 | Vérifier que le serveur peut écrire dans un stockage, ou dans un stockage à créer                              |
| [`bp admin storages update`](#bp-admin-storages-update)                     | Renommer un stockage, ou modifier ses paramètres                                                               |
| [`bp admin storages default`](#bp-admin-storages-default)                   | Faire d’un stockage celui par défaut, pour les nouveaux espaces de travail                                     |
| [`bp admin storages delete`](#bp-admin-storages-delete)                     | Supprimer des stockages qu’aucun espace de travail n’utilise                                                   |
| [`bp admin providers`](#bp-admin-providers)                                 | La connexion sociale de l’instance : Google, Apple, Microsoft, LinkedIn, GitHub                                |
| [`bp admin providers list`](#bp-admin-providers-list)                       | Lister les fournisseurs : s’ils sont activés, leurs identifiants, l’URL de redirection à enregistrer           |
| [`bp admin providers set`](#bp-admin-providers-set)                         | Donner les identifiants d’un fournisseur                                                                       |
| [`bp admin providers on`](#bp-admin-providers-on)                           | Proposer un fournisseur, une fois ses identifiants donnés                                                      |
| [`bp admin providers off`](#bp-admin-providers-off)                         | Ne plus proposer un fournisseur                                                                                |
| [`bp admin nodes`](#bp-admin-nodes)                                         | Les serveurs des appels : les SFU, qui les transportent, et les serveurs TURN, qui les relaient                |
| [`bp admin nodes list`](#bp-admin-nodes-list)                               | Lister les nœuds, par nom, avec leur charge                                                                    |
| [`bp admin nodes show`](#bp-admin-nodes-show)                               | Afficher un nœud et sa charge                                                                                  |
| [`bp admin nodes create`](#bp-admin-nodes-create)                           | Enregistrer un SFU ou un serveur TURN, et obtenir sa clé                                                       |
| [`bp admin nodes update`](#bp-admin-nodes-update)                           | Changer le nom, les adresses, la capacité ou la région d’un nœud                                               |
| [`bp admin nodes drain`](#bp-admin-nodes-drain)                             | Ne plus donner à un nœud de nouveaux appels, ou relais ; ceux qu’il a continuent                               |
| [`bp admin nodes activate`](#bp-admin-nodes-activate)                       | Remettre en service un nœud retiré                                                                             |
| [`bp admin nodes replace-key`](#bp-admin-nodes-replace-key)                 | Donner une nouvelle clé à un nœud                                                                              |
| [`bp admin nodes delete`](#bp-admin-nodes-delete)                           | Supprimer un nœud que rien n’utilise                                                                           |
| [`bp admin nodes keys`](#bp-admin-nodes-keys)                               | Afficher l’état des clés des appels, jamais les clés                                                           |
| [`bp admin nodes rotate-key`](#bp-admin-nodes-rotate-key)                   | Remplacer une clé des appels                                                                                   |

## bp admin workspaces

Les espaces de travail de l’instance : les créer, les modifier, les supprimer, et gérer leurs membres.

En plus court : `bp admin ws`.

Un espace de travail se désigne par son slug, son nom quand aucun autre ne le porte, ou son identifiant ; un utilisateur par son e-mail, son identifiant, ou me.

## bp admin workspaces list

Lister les espaces de travail en service, par slug.

En plus court : `bp admin workspaces ls`.

```sh
bp admin workspaces list [options] [recherche]
```

La recherche porte sur les noms. En mode interactif, une vue : Entrée affiche un espace de travail, m ouvre ses membres, n en crée un, e en modifie un, d en supprime un, r en restaure un supprimé.

| Option                 | Rôle                                                                |
| ---------------------- | ------------------------------------------------------------------- |
| `--limit, -L <nombre>` | affiche au plus ce nombre d’éléments (par défaut : 30)              |
| `--all`                | affiche tous les éléments, en récupérant toutes les pages           |
| `--deleted`            | plutôt ceux qui sont supprimés, jusqu’à leur disparition définitive |

## bp admin workspaces show

Afficher un espace de travail, en service ou supprimé.

```sh
bp admin workspaces show [options] <espace>
```

Ses membres : `bp adm ws members ls`.

## bp admin workspaces create

Créer un espace de travail.

En plus court : `bp admin workspaces add`.

```sh
bp admin workspaces create [options] <nom>
```

Il est d’abord vide, sans même la personne qui le crée : `--owner` y ajoute un utilisateur de l’instance comme admin. Sans `--storage`, il reçoit le stockage par défaut de l’instance, ou le premier créé plus tard ; un stockage ne peut plus être changé ensuite. Avec `--no-storage`, il n’en a pas : il n’accepte ni fichier, ni emoji, ni photo de profil tant que `bp adm ws update` `--storage` ne lui en donne pas un, une seule fois.

| Option                        | Rôle                                                                                            |
| ----------------------------- | ----------------------------------------------------------------------------------------------- |
| `--slug <slug>`               | son slug, dans son adresse ; tiré du nom par défaut                                             |
| `--description <description>` | sa description                                                                                  |
| `--plan <forfait>`            | son forfait ; aucun par défaut, donc sans limite                                                |
| `--storage <stockage>`        | le stockage de ses fichiers                                                                     |
| `--no-storage`                | aucun stockage, même si l’instance en a un par défaut                                           |
| `--locale <langue>`           | sa langue, comme fr_FR : celle des comptes créés en y invitant des personnes ; en_US par défaut |
| `--owner <utilisateur>`       | l’utilisateur qui devient son admin                                                             |
| `--first-name <prénom>`       | le prénom de `--owner` dans cet espace                                                          |
| `--last-name <nom>`           | le nom de famille de `--owner` dans cet espace                                                  |

## bp admin workspaces update

Modifier un espace de travail : son nom, son adresse, sa langue, son forfait, ce que ses membres peuvent faire.

En plus court : `bp admin workspaces edit`.

```sh
bp admin workspaces update [options] <espace>
```

Seul ce qui est donné change ; une description vide l’efface. Un nouveau slug change l’adresse : les liens vers l’ancienne ne marchent plus. Un stockage n’est donné qu’à un espace de travail qui n’en a pas, pour de bon. En lecture seule, les membres lisent et exportent mais ne modifient rien ; verrouillé, ils peuvent seulement partir avec leurs données ; les deux demandent d’abord confirmation (`--yes` dans les scripts). Sans option en mode interactif, un formulaire les a toutes.

| Option                        | Rôle                                                                         |
| ----------------------------- | ---------------------------------------------------------------------------- |
| `--name <nom>`                | son nouveau nom                                                              |
| `--slug <slug>`               | son nouveau slug, dans son adresse                                           |
| `--description <description>` | sa description                                                               |
| `--plan <forfait>`            | son forfait, ou none                                                         |
| `--storage <stockage>`        | le stockage de ses fichiers, quand il n’en a pas                             |
| `--locale <langue>`           | sa langue, comme fr_FR : celle des comptes créés en y invitant des personnes |
| `--state <état>`              | ce que ses membres peuvent faire : un état, active, read-only ou locked      |

## bp admin workspaces delete

Supprimer des espaces de travail, qui restent un temps restaurables.

En plus court : `bp admin workspaces rm`.

```sh
bp admin workspaces delete [options] <espace>...
```

Leurs membres les perdent tout de suite. L’instance les garde le nombre de jours de son paramètre workspaces.workspaces.purge_days, 30 par défaut ; ensuite, tout leur contenu est supprimé pour de bon.

## bp admin workspaces restore

Restaurer des espaces de travail supprimés.

```sh
bp admin workspaces restore [options] <espace>...
```

Tels qu’ils étaient, avec leurs membres, données et fichiers. `bp adm ws ls` `--deleted` les liste.

## bp admin workspaces members

Lister les membres d’un espace de travail, en ajouter, les réinviter et en retirer.

En plus court : `bp admin workspaces mb`.

## bp admin workspaces members list

Lister les membres d’un espace de travail, par e-mail.

En plus court : `bp admin workspaces members ls`.

```sh
bp admin workspaces members list [options] <espace>
```

En mode interactif, une vue : n ajoute un membre, a le nomme admin ou lui retire ce rôle, i renvoie son invitation, x exporte ses données, d le retire.

| Option                 | Rôle                                                      |
| ---------------------- | --------------------------------------------------------- |
| `--limit, -L <nombre>` | affiche au plus ce nombre d’éléments (par défaut : 30)    |
| `--all`                | affiche tous les éléments, en récupérant toutes les pages |

## bp admin workspaces members add

Ajouter un utilisateur de l’instance à un espace de travail.

```sh
bp admin workspaces members add [options] <espace> <utilisateur>
```

Sans `--first-name` ni `--last-name`, la personne reçoit le nom qu’elle a déjà dans l’instance ; si elle n’en a pas, le mode interactif le demande. Une personne déjà dans l’espace de travail y est renommée. Les personnes sans compte sont créées avec `bp adm u create`, ou invitées par les admins de l’espace de travail : `bp mb invite`.

| Option                  | Rôle                                          |
| ----------------------- | --------------------------------------------- |
| `--first-name <prénom>` | son prénom dans cet espace de travail         |
| `--last-name <nom>`     | son nom de famille dans cet espace de travail |

## bp admin workspaces members resend

Renvoyer l’invitation de membres qui n’ont jamais choisi de mot de passe.

```sh
bp admin workspaces members resend [options] <espace> <utilisateur>...
```

Au plus une fois par heure ; les liens déjà envoyés marchent toujours. Quand l’instance n’envoie pas d’e-mails, bp affiche le lien à leur donner.

## bp admin workspaces members remove

Retirer des membres d’un espace de travail.

En plus court : `bp admin workspaces members rm`.

```sh
bp admin workspaces members remove [options] <espace> <utilisateur>...
```

Ils perdent l’accès ; leur compte, leurs autres espaces de travail et ce qu’ils ont écrit restent.

## bp admin workspaces admins

Nommer des membres admins d’un espace de travail, ou leur retirer ce rôle.

`bp adm ws members ls` montre qui ils sont.

## bp admin workspaces admins grant

Nommer des membres admins d’un espace de travail.

```sh
bp admin workspaces admins grant [options] <espace> <utilisateur>...
```

## bp admin workspaces admins revoke

Retirer le rôle d’admin à des membres.

```sh
bp admin workspaces admins revoke [options] <espace> <utilisateur>...
```

## bp admin workspaces erase-member

Retirer un membre d’un espace de travail pour de bon, et en effacer ses données.

```sh
bp admin workspaces erase-member [options] <espace> <utilisateur>
```

Seulement sur sa demande écrite : c’est irréversible, et inscrit au journal d’administration. Ses messages et commentaires sont effacés, ce que ce membre était seul à voir est supprimé, et ce qu’il a partagé (pages, tâches, événements) reste sans son nom. Son compte et ses autres espaces de travail restent. Demande deux fois : une question, puis son e-mail à taper ; un script donne `--yes` et `--confirm`.

| Option               | Rôle                                             |
| -------------------- | ------------------------------------------------ |
| `--confirm <e-mail>` | l’e-mail du membre, pour confirmer sans question |

## bp admin workspaces export-member

Exporter les données d’un membre d’un espace de travail.

```sh
bp admin workspaces export-member [options] <espace> <utilisateur>
```

Seulement sur sa demande écrite : c’est inscrit au journal d’administration. C’est à moi de télécharger l’archive, parmi mes propres exports, et de la lui remettre. Un par heure pour un membre.

## bp admin users

Les utilisateurs de l’instance : leurs comptes, noms, sessions et espaces de travail.

En plus court : `bp admin u`.

Un utilisateur est désigné par son e-mail, son identifiant, ou me. Les membres d’un espace de travail se gèrent avec `bp adm ws members`.

## bp admin users list

Lister les utilisateurs de l’instance, par e-mail.

En plus court : `bp admin users ls`.

```sh
bp admin users list [options] [recherche]
```

La recherche porte sur les e-mails. En mode interactif, une vue : Entrée affiche un utilisateur, n en crée un, w ouvre ses espaces de travail, e modifie son compte, r ses noms, x le déconnecte, m réinitialise ses seconds facteurs.

| Option                 | Rôle                                                                                                                                       |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ |
| `--limit, -L <nombre>` | affiche au plus ce nombre d’éléments (par défaut : 30)                                                                                     |
| `--all`                | affiche tous les éléments, en récupérant toutes les pages                                                                                  |
| `--sort <email>`       | trie par email (e-mail), created (les derniers créés d’abord), role (les admins de l’instance d’abord) ou account (les désactivés d’abord) |
| `--bots`               | les bots des intégrations, au lieu des personnes                                                                                           |

## bp admin users show

Afficher un utilisateur : son compte, et son nom dans chaque espace de travail.

```sh
bp admin users show [options] <utilisateur>
```

## bp admin users create

Créer un utilisateur, dans un ou plusieurs espaces de travail, et l’inviter.

En plus court : `bp admin users add`.

```sh
bp admin users create [options] <e-mail>
```

Avec son nom, comme dans un e-mail : "Ada Lovelace \<ada@example.com>", ou avec `--first-name` et `--last-name` : c’est le sien dans l’instance et dans chaque espace de travail donné. Un e-mail l’invite dans le premier, à choisir un mot de passe ; quand l’instance n’envoie pas d’e-mails, bp affiche le lien à lui donner. Tout est fait, ou rien. `--instance-admin` demande d’abord confirmation (`--yes` dans un script). Une personne qui a un compte est ajoutée à un espace de travail avec `bp adm ws members add`. Ici, `--workspace` dit où va la personne : une autre instance se choisit avec bp `-w` avant la commande.

| Option                   | Rôle                                                                             |
| ------------------------ | -------------------------------------------------------------------------------- |
| `--workspace <espace>`   | un espace que la personne rejoint, nécessaire ; répétable                        |
| `--first-name <prénom>`  | leur prénom                                                                      |
| `--last-name <nom>`      | leur nom de famille                                                              |
| `--middle-name <prénom>` | leur deuxième prénom                                                             |
| `--nickname <surnom>`    | leur surnom                                                                      |
| `--title <titre>`        | leur titre, comme Dr                                                             |
| `--locale <langue>`      | la langue du compte, comme fr_FR ; par défaut celle du premier espace de travail |
| `--instance-admin`       | admin de l’instance                                                              |

## bp admin users update

Modifier le compte d’un utilisateur : désactivé ou non, admin de l’instance ou non, langue, fuseau horaire.

En plus court : `bp admin users edit`.

```sh
bp admin users update [options] <utilisateur>
```

Seul ce qui est donné change. Désactivé, un compte ne peut plus se connecter, et ses sessions se terminent ; `--disabled=false` le réactive. Un admin de l’instance gère tous ses espaces de travail, utilisateurs et paramètres ; `--instance-admin=false` retire ce rôle. Les deux demandent d’abord (`--yes` dans les scripts), et je ne peux ni désactiver mon propre compte ni lui retirer ce rôle. Un fuseau horaire vide prend celui de l’appareil : `--timezone` "". L’e-mail ne peut pas être changé ; les noms, si : `bp adm u names`. Sans option en mode interactif, un formulaire les propose toutes.

| Option                 | Rôle                                                      |
| ---------------------- | --------------------------------------------------------- |
| `--instance-admin`     | admin de l’instance (=false : ne l’est plus)              |
| `--disabled`           | ne peut plus se connecter (=false : le peut de nouveau)   |
| `--locale <langue>`    | la langue dans laquelle BusyPeople lui écrit, comme fr_FR |
| `--timezone <horaire>` | son fuseau horaire, comme Europe/Paris                    |

## bp admin users names

Changer le nom d’un utilisateur dans un espace de travail, ou dans l’instance.

```sh
bp admin users names [options] <utilisateur> [espace]
```

Sans espace de travail, le nom dans l’instance : bp le donne dans les espaces de travail où l’utilisateur est ajouté. Seul ce qui est donné change ; une valeur vide l’efface, sauf pour le prénom et le nom dans un espace de travail : `--nickname` "". Chaque espace de travail dit s’il utilise les titres et les surnoms. Sans option en mode interactif, un formulaire les propose tous.

| Option                   | Rôle                 |
| ------------------------ | -------------------- |
| `--first-name <prénom>`  | leur prénom          |
| `--last-name <nom>`      | leur nom de famille  |
| `--middle-name <prénom>` | leur deuxième prénom |
| `--nickname <surnom>`    | leur surnom          |
| `--title <titre>`        | leur titre, comme Dr |

## bp admin users sign-out

Terminer les sessions d’utilisateurs, dans tous les espaces de travail.

```sh
bp admin users sign-out [options] <utilisateur>...
```

Sur tous leurs appareils, qui disent pourquoi ; un e-mail les prévient aussi. Ils peuvent se reconnecter : `--disabled` de `bp adm u update` l’empêche. Ma propre session en cours reste.

## bp admin users reset-mfa

Retirer les seconds facteurs d’utilisateurs qui les ont perdus.

```sh
bp admin users reset-mfa [options] <utilisateur>...
```

Avec leurs codes de récupération et leurs navigateurs de confiance : ils se connectent avec leur seul mot de passe, puis ajoutent de nouveau un second facteur. Assurez-vous que la demande vient bien d’eux. C’est inscrit au journal d’administration.

## bp admin users workspaces

Lister les espaces de travail d’un utilisateur.

En plus court : `bp admin users ws`.

```sh
bp admin users workspaces [options] <utilisateur>
```

L’ajouter à un espace, ou l’en retirer : `bp adm ws members`. En mode interactif, une vue : r change son nom dans un espace de travail.

## bp admin plans

Les forfaits de l’instance : ce que peuvent utiliser les espaces de travail qui en ont un.

Un forfait se désigne par son nom ou son identifiant. Donnez-en un à un espace de travail avec `bp adm ws update` `--plan` ; un espace de travail sans forfait a toutes les fonctionnalités et aucune limite.

## bp admin plans list

Lister les forfaits, par nom.

En plus court : `bp admin plans ls`.

```sh
bp admin plans list [options] [recherche]
```

La recherche porte sur les noms. En mode interactif, une vue : Entrée affiche un forfait, n en crée un, e en modifie un, d en supprime un.

| Option                 | Rôle                                                      |
| ---------------------- | --------------------------------------------------------- |
| `--limit, -L <nombre>` | affiche au plus ce nombre d’éléments (par défaut : 30)    |
| `--all`                | affiche tous les éléments, en récupérant toutes les pages |

## bp admin plans show

Afficher un forfait : ses limites et ses fonctionnalités.

```sh
bp admin plans show [options] <forfait>
```

Avec `--json`, ce que prend `--file` de create et update.

## bp admin plans create

Créer un forfait.

En plus court : `bp admin plans add`.

```sh
bp admin plans create [options] <nom>
```

Ce qui n’est pas donné est illimité, mais une fonctionnalité qui n’est pas donnée est désactivée dans les espaces de travail qui ont le forfait. Les options passent avant ce que dit `--file`. Sans argument en mode interactif, un formulaire.

| Option                         | Rôle                                                                                                               |
| ------------------------------ | ------------------------------------------------------------------------------------------------------------------ |
| `--description <description>`  | sa description, pour les administrateurs                                                                           |
| `--users <nombre>`             | le maximum d’utilisateurs d’un espace de travail : un nombre, ou unlimited                                         |
| `--storage <taille>`           | le maximum que prennent ses fichiers : une taille comme 10GB, ou unlimited                                         |
| `--messages <nombre>`          | le maximum de messages : un nombre, ou unlimited                                                                   |
| `--projects <nombre>`          | le maximum de projets : un nombre, ou unlimited                                                                    |
| `--documents <nombre>`         | le maximum de pages : un nombre, ou unlimited                                                                      |
| `--call-participants <nombre>` | le maximum de participants à un appel : un nombre à partir de 2, ou unlimited                                      |
| `--call-hours <nombre>`        | le maximum d’heures d’appels par mois calendaire (UTC) : un nombre, ou unlimited                                   |
| `--limit <clé=nombre>`         | limite un paramètre des espaces de travail : clé=nombre, ou clé=unlimited (à répéter) ; voir `bp adm plans limits` |
| `--file, -F <chemin>`          | lit le forfait depuis ce chemin, en JSON avec commentaires, comme l’écrit show `--json` ; - pour l’entrée standard |
| `--feature <fonctionnalité>`   | inclut cette fonctionnalité, ou all (à répéter) ; voir `bp adm plans features`                                     |

## bp admin plans update

Modifier un forfait, y compris pour les espaces de travail qui l’ont.

En plus court : `bp admin plans edit`.

```sh
bp admin plans update [options] <forfait>
```

Seul ce qui est donné change ; une description vide l’efface. Dans `--file`, null retire une limite, et les fonctionnalités données remplacent celles du forfait ; les options passent avant. Sans option en mode interactif, un formulaire.

| Option                              | Rôle                                                                                                               |
| ----------------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| `--name <nom>`                      | son nouveau nom                                                                                                    |
| `--description <description>`       | sa description, pour les administrateurs                                                                           |
| `--users <nombre>`                  | le maximum d’utilisateurs d’un espace de travail : un nombre, ou unlimited                                         |
| `--storage <taille>`                | le maximum que prennent ses fichiers : une taille comme 10GB, ou unlimited                                         |
| `--messages <nombre>`               | le maximum de messages : un nombre, ou unlimited                                                                   |
| `--projects <nombre>`               | le maximum de projets : un nombre, ou unlimited                                                                    |
| `--documents <nombre>`              | le maximum de pages : un nombre, ou unlimited                                                                      |
| `--call-participants <nombre>`      | le maximum de participants à un appel : un nombre à partir de 2, ou unlimited                                      |
| `--call-hours <nombre>`             | le maximum d’heures d’appels par mois calendaire (UTC) : un nombre, ou unlimited                                   |
| `--limit <clé=nombre>`              | limite un paramètre des espaces de travail : clé=nombre, ou clé=unlimited (à répéter) ; voir `bp adm plans limits` |
| `--file, -F <chemin>`               | lit le forfait depuis ce chemin, en JSON avec commentaires, comme l’écrit show `--json` ; - pour l’entrée standard |
| `--add-feature <fonctionnalité>`    | inclut aussi cette fonctionnalité, ou all (à répéter)                                                              |
| `--remove-feature <fonctionnalité>` | n’inclut plus cette fonctionnalité, ou all (à répéter)                                                             |

## bp admin plans delete

Supprimer des forfaits.

En plus court : `bp admin plans rm`.

```sh
bp admin plans delete [options] <forfait>...
```

Les espaces de travail qui en ont un se retrouvent sans forfait : avec toutes les fonctionnalités, et aucune limite.

## bp admin plans features

Lister les fonctionnalités qu’un forfait peut inclure.

```sh
bp admin plans features [options]
```

## bp admin plans limits

Lister les paramètres des espaces de travail qu’un forfait peut limiter.

```sh
bp admin plans limits [options]
```

## bp admin settings

Les paramètres de l’instance : les lire et les modifier.

Ce sont ceux de toute l’instance : les admins d’un espace de travail modifient les siens avec `bp workspace settings`.

## bp admin settings list

Lister les paramètres par clé, avec leurs valeurs.

En plus court : `bp admin settings ls`.

```sh
bp admin settings list [options] [recherche]
```

La recherche porte sur les clés, les titres et les descriptions. Les valeurs secrètes sont masquées. En mode interactif, Entrée modifie le paramètre sélectionné, et d lui rend sa valeur par défaut.

| Option                   | Rôle                                                      |
| ------------------------ | --------------------------------------------------------- |
| `--category <catégorie>` | seulement ceux de cette catégorie, le début de leurs clés |
| `--changed`              | seulement ceux qui n’ont pas leur valeur par défaut       |

## bp admin settings get

Afficher un réglage : sa valeur, ce qu’il fait et ce qu’il prend.

```sh
bp admin settings get [options] <réglage>
```

Dans un script, affiche la valeur seule. Une valeur secrète est masquée : `--reveal` la montre.

| Option     | Rôle                      |
| ---------- | ------------------------- |
| `--reveal` | montre une valeur secrète |

## bp admin settings set

Modifier un réglage, ou lui rendre sa valeur par défaut.

```sh
bp admin settings set [options] <réglage> [valeur]
```

on et off sont les valeurs d’un interrupteur, et une durée s’écrit 45s, 1h30m ou 7d ; `bp adm settings get` montre ce que prend un paramètre. Une valeur secrète est demandée, ou lue avec `--stdin`, jamais donnée en argument. Un paramètre avec un avertissement demande d’abord confirmation (`--yes` dans les scripts).

| Option      | Rôle                                   |
| ----------- | -------------------------------------- |
| `--default` | lui rend sa valeur par défaut          |
| `--stdin`   | lit la valeur depuis l’entrée standard |

## bp admin storages

Les stockages de l’instance : là où sont gardés les fichiers des espaces de travail.

Un stockage se désigne par son nom ou son identifiant. C’est un dossier du serveur (local), un bucket de S3 ou d’un service compatible (s3), ou un conteneur d’Azure Blob Storage (azblob). Un nouvel espace de travail reçoit celui par défaut.

## bp admin storages list

Lister les stockages, par nom.

En plus court : `bp admin storages ls`.

```sh
bp admin storages list [options] [recherche]
```

La recherche porte sur les noms. En mode interactif, une vue : Entrée affiche un stockage, n en crée un, e en modifie un, v en vérifie un, t en fait celui par défaut, d en supprime un.

| Option                 | Rôle                                                      |
| ---------------------- | --------------------------------------------------------- |
| `--limit, -L <nombre>` | affiche au plus ce nombre d’éléments (par défaut : 30)    |
| `--all`                | affiche tous les éléments, en récupérant toutes les pages |
| `--type <type>`        | seulement ceux de ce type : local, s3 ou azblob           |

## bp admin storages show

Afficher un stockage et ses paramètres.

```sh
bp admin storages show [options] <stockage>
```

Sa clé secrète est omise : `--reveal` la montre.

| Option     | Rôle                  |
| ---------- | --------------------- |
| `--reveal` | montre sa clé secrète |

## bp admin storages create

Créer un stockage.

En plus court : `bp admin storages add`.

```sh
bp admin storages create [options] <local|s3|azblob> <nom>
```

Le serveur le vérifie d’abord, en y écrivant puis en y supprimant un fichier. Le premier stockage d’une instance est celui par défaut. Une clé secrète est demandée, ou lue avec `--stdin` ou dans `--file`, jamais donnée en argument. Sans argument en mode interactif, un formulaire.

| Option                       | Rôle                                                                                          |
| ---------------------------- | --------------------------------------------------------------------------------------------- |
| `--root-path <dossier>`      | local : le dossier du serveur, depuis sa racine                                               |
| `--file-mode <mode>`         | local : le mode des fichiers, en octal ; 600 par défaut                                       |
| `--bucket <bucket>`          | s3 : le bucket                                                                                |
| `--endpoint <adresse>`       | s3 : l’adresse du service, comme https://s3.amazonaws.com                                     |
| `--region <région>`          | s3 : la région ; us-east-1 par défaut                                                         |
| `--access-key <identifiant>` | s3 : l’identifiant de la clé d’accès                                                          |
| `--path-style`               | s3 : nomme le bucket dans le chemin, pas dans l’hôte, comme l’exige MinIO                     |
| `--account-url <adresse>`    | azblob : l’adresse du compte, comme https://account.blob.core.windows.net/                    |
| `--container <conteneur>`    | azblob : le conteneur, qui existe déjà                                                        |
| `--stdin`                    | lit la clé secrète (s3), ou la clé du compte (azblob, pour Azurite), depuis l’entrée standard |
| `--file, -F <chemin>`        | lit les paramètres depuis ce chemin, en JSON avec commentaires ; - pour l’entrée standard     |
| `--default`                  | en fait celui par défaut, pour les nouveaux espaces de travail                                |

## bp admin storages validate

Vérifier que le serveur peut écrire dans un stockage, ou dans un stockage à créer.

```sh
bp admin storages validate [options] <stockage|local|s3|azblob>
```

Le serveur y écrit puis y supprime un fichier, et ne change rien d’autre. Avec un type et des paramètres, comme les prend create, il vérifie un stockage avant sa création ; avec les options de update, une modification avant de la faire.

| Option                       | Rôle                                                                                          |
| ---------------------------- | --------------------------------------------------------------------------------------------- |
| `--root-path <dossier>`      | local : le dossier du serveur, depuis sa racine                                               |
| `--file-mode <mode>`         | local : le mode des fichiers, en octal ; 600 par défaut                                       |
| `--bucket <bucket>`          | s3 : le bucket                                                                                |
| `--endpoint <adresse>`       | s3 : l’adresse du service, comme https://s3.amazonaws.com                                     |
| `--region <région>`          | s3 : la région ; us-east-1 par défaut                                                         |
| `--access-key <identifiant>` | s3 : l’identifiant de la clé d’accès                                                          |
| `--path-style`               | s3 : nomme le bucket dans le chemin, pas dans l’hôte, comme l’exige MinIO                     |
| `--account-url <adresse>`    | azblob : l’adresse du compte, comme https://account.blob.core.windows.net/                    |
| `--container <conteneur>`    | azblob : le conteneur, qui existe déjà                                                        |
| `--stdin`                    | lit la clé secrète (s3), ou la clé du compte (azblob, pour Azurite), depuis l’entrée standard |
| `--file, -F <chemin>`        | lit les paramètres depuis ce chemin, en JSON avec commentaires ; - pour l’entrée standard     |

## bp admin storages update

Renommer un stockage, ou modifier ses paramètres.

En plus court : `bp admin storages edit`.

```sh
bp admin storages update [options] <stockage>
```

Seul ce qui est donné change, sa clé secrète comprise ; une valeur vide efface un paramètre facultatif. Son type ne peut pas changer. Le serveur vérifie les nouveaux paramètres avant de les utiliser. Ses fichiers ne sont pas déplacés : ils doivent être là où le disent les nouveaux paramètres, donc bp demande d’abord confirmation quand il en a. Sans option en mode interactif, un formulaire.

| Option                       | Rôle                                                                                          |
| ---------------------------- | --------------------------------------------------------------------------------------------- |
| `--name <nom>`               | son nouveau nom                                                                               |
| `--root-path <dossier>`      | local : le dossier du serveur, depuis sa racine                                               |
| `--file-mode <mode>`         | local : le mode des fichiers, en octal ; 600 par défaut                                       |
| `--bucket <bucket>`          | s3 : le bucket                                                                                |
| `--endpoint <adresse>`       | s3 : l’adresse du service, comme https://s3.amazonaws.com                                     |
| `--region <région>`          | s3 : la région ; us-east-1 par défaut                                                         |
| `--access-key <identifiant>` | s3 : l’identifiant de la clé d’accès                                                          |
| `--path-style`               | s3 : nomme le bucket dans le chemin, pas dans l’hôte, comme l’exige MinIO                     |
| `--account-url <adresse>`    | azblob : l’adresse du compte, comme https://account.blob.core.windows.net/                    |
| `--container <conteneur>`    | azblob : le conteneur, qui existe déjà                                                        |
| `--stdin`                    | lit la clé secrète (s3), ou la clé du compte (azblob, pour Azurite), depuis l’entrée standard |
| `--file, -F <chemin>`        | lit les paramètres depuis ce chemin, en JSON avec commentaires ; - pour l’entrée standard     |

## bp admin storages default

Faire d’un stockage celui par défaut, pour les nouveaux espaces de travail.

```sh
bp admin storages default [options] <stockage>
```

Les espaces de travail qui ont un stockage le gardent.

## bp admin storages delete

Supprimer des stockages qu’aucun espace de travail n’utilise.

En plus court : `bp admin storages rm`.

```sh
bp admin storages delete [options] <stockage>...
```

L’instance les oublie ; rien n’est supprimé là où ils gardent les fichiers.

## bp admin providers

La connexion sociale de l’instance : Google, Apple, Microsoft, LinkedIn, GitHub.

Les membres se connectent avec les fournisseurs activés, dans les espaces de travail qui les permettent. Chacun demande des identifiants, donnés par sa console de développeur, où son URL de redirection doit être enregistrée. Les fournisseurs d’identité d’un espace de travail sont dans `bp workspace idp`.

## bp admin providers list

Lister les fournisseurs : s’ils sont activés, leurs identifiants, l’URL de redirection à enregistrer.

En plus court : `bp admin providers ls`.

```sh
bp admin providers list [options]
```

En mode interactif, une vue : Entrée affiche un fournisseur, c donne ses identifiants, o l’active ou le désactive.

## bp admin providers set

Donner les identifiants d’un fournisseur.

```sh
bp admin providers set [options] <fournisseur>
```

Seul ce qui est donné change. Le secret est demandé, ou lu avec `--stdin`, jamais donné en argument : le secret client, ou le fichier .p8 pour Apple (`--stdin` \< key.p8). Sans option en mode interactif, un formulaire.

| Option             | Rôle                                                                  |
| ------------------ | --------------------------------------------------------------------- |
| `--client-id <id>` | l’id client (pour Apple, le Services ID)                              |
| `--team-id <id>`   | apple : l’id de l’équipe                                              |
| `--key-id <id>`    | apple : l’id de la clé                                                |
| `--stdin`          | lit le secret client, ou la clé privée d’Apple, sur l’entrée standard |

## bp admin providers on

Proposer un fournisseur, une fois ses identifiants donnés.

```sh
bp admin providers on [options] <fournisseur>
```

## bp admin providers off

Ne plus proposer un fournisseur.

```sh
bp admin providers off [options] <fournisseur>
```

Ses identifiants sont gardés.

## bp admin nodes

Les serveurs des appels : les SFU, qui les transportent, et les serveurs TURN, qui les relaient.

Un nœud est désigné par son nom ou son id. En enregistrer un donne sa clé et ne démarre aucun serveur ; en supprimer un n’en arrête aucun. Pour enlever un nœud sans couper d’appel : `bp adm nodes drain` \<nœud> `--wait`, arrêtez son serveur, puis `bp adm nodes delete` \<nœud>.

## bp admin nodes list

Lister les nœuds, par nom, avec leur charge.

En plus court : `bp admin nodes ls`.

```sh
bp admin nodes list [options] [recherche]
```

La recherche se fait dans les noms. La charge, ce sont les appareils d’un SFU, ou les relais d’un serveur TURN, sur sa capacité. En mode interactif, une vue : Entrée affiche un nœud, n en enregistre un, e en modifie un, x en retire un du service, a en remet un en service, r remplace une clé, d en supprime un.

| Option                 | Rôle                                                      |
| ---------------------- | --------------------------------------------------------- |
| `--limit, -L <nombre>` | affiche au plus ce nombre d’éléments (par défaut : 30)    |
| `--all`                | affiche tous les éléments, en récupérant toutes les pages |
| `--type <type>`        | seulement ceux de ce type : sfu ou turn                   |

## bp admin nodes show

Afficher un nœud et sa charge.

```sh
bp admin nodes show [options] <nœud>
```

## bp admin nodes create

Enregistrer un SFU ou un serveur TURN, et obtenir sa clé.

En plus court : `bp admin nodes add`.

```sh
bp admin nodes create [options] <sfu|turn> <nom>
```

Un SFU a besoin de `--url` et `--capacity`, un serveur TURN de `--turn-url` et `--capacity`. Aucun serveur n’est démarré : démarrez-le avec les variables affichées, qui vont sur la sortie standard, pour que > node.env les garde. La clé n’est affichée qu’une fois. Sans argument en mode interactif, un formulaire.

| Option                 | Rôle                                                                                              |
| ---------------------- | ------------------------------------------------------------------------------------------------- |
| `--url <adresse>`      | l’adresse d’un SFU, en wss:// ou ws://                                                            |
| `--turn-url <adresse>` | une adresse d’un serveur TURN, en turn: ou turns: (répétez-la, 8 au plus)                         |
| `--capacity <nombre>`  | le plus d’appareils d’un SFU, ou de relais d’un serveur TURN, que sa machine supporte : un nombre |
| `--region <texte>`     | où il est, un texte pour les administrateurs                                                      |
| `--draining`           | ne lui donne rien avant `bp adm nodes activate`, pour le vérifier d’abord                         |

## bp admin nodes update

Changer le nom, les adresses, la capacité ou la région d’un nœud.

En plus court : `bp admin nodes edit`.

```sh
bp admin nodes update [options] <nœud>
```

Seul ce qui est donné change ; les `--turn-url` donnés remplacent tous ceux qu’il a, et un `--region` vide l’efface. Son type ne peut pas changer. Sans option en mode interactif, un formulaire.

| Option                 | Rôle                                                                                              |
| ---------------------- | ------------------------------------------------------------------------------------------------- |
| `--name <nom>`         | son nouveau nom                                                                                   |
| `--url <adresse>`      | l’adresse d’un SFU, en wss:// ou ws://                                                            |
| `--turn-url <adresse>` | une adresse d’un serveur TURN, en turn: ou turns: (répétez-la, 8 au plus)                         |
| `--capacity <nombre>`  | le plus d’appareils d’un SFU, ou de relais d’un serveur TURN, que sa machine supporte : un nombre |
| `--region <texte>`     | où il est, un texte pour les administrateurs                                                      |

## bp admin nodes drain

Ne plus donner à un nœud de nouveaux appels, ou relais ; ceux qu’il a continuent.

```sh
bp admin nodes drain [options] <nœud>
```

On peut encore rejoindre les appels qu’il a. Avec `--wait`, la commande réussit une fois que rien n’utilise le nœud : son serveur peut alors être arrêté. Un serveur TURN reste utilisé une minute au moins.

| Option               | Rôle                                                                                               |
| -------------------- | -------------------------------------------------------------------------------------------------- |
| `--wait`             | attend que rien ne l’utilise                                                                       |
| `--max-wait <durée>` | avec `--wait`, échoue après cette durée (30m, 2h) s’il est encore utilisé ; sans limite par défaut |

## bp admin nodes activate

Remettre en service un nœud retiré.

```sh
bp admin nodes activate [options] <nœud>
```

## bp admin nodes replace-key

Donner une nouvelle clé à un nœud.

```sh
bp admin nodes replace-key [options] <nœud>
```

La clé qu’il a marche jusqu’à ce que la nouvelle serve pour la première fois : redémarrez son serveur avec les variables affichées, qui vont sur la sortie standard. Redémarrer un SFU coupe ses appels : retirez-le d’abord du service avec drain. La clé n’est affichée qu’une fois.

| Option       | Rôle                                                          |
| ------------ | ------------------------------------------------------------- |
| `--drop-old` | pour une clé qui a fuité : refuse tout de suite celle qu’il a |

## bp admin nodes delete

Supprimer un nœud que rien n’utilise.

En plus court : `bp admin nodes rm`.

```sh
bp admin nodes delete [options] <nœud>
```

Retirez-le d’abord du service avec drain. Son serveur n’est pas arrêté, mais ne peut plus se connecter. `--yes` répond à la question, mais ne termine jamais d’appel : seul `--force` le fait.

| Option    | Rôle                                                                     |
| --------- | ------------------------------------------------------------------------ |
| `--force` | le supprime même utilisé, ce qui termine ses appels, ou coupe ses relais |

## bp admin nodes keys

Afficher l’état des clés des appels, jamais les clés.

```sh
bp admin nodes keys [options]
```

room signe les jetons qui laissent entrer les appareils dans les appels, turn les identifiants des serveurs TURN. Chacune est remplacée d’elle-même de temps en temps.

## bp admin nodes rotate-key

Remplacer une clé des appels.

```sh
bp admin nodes rotate-key [options] <room|turn>
```

Aucun appel n’est coupé : la clé précédente marche encore une heure une fois que chaque nœud a la nouvelle. Avec `--drop-old`, pour une clé qui a fuité, les précédentes sont refusées tout de suite, après une confirmation.

| Option       | Rôle                                                                                                                                         |
| ------------ | -------------------------------------------------------------------------------------------------------------------------------------------- |
| `--drop-old` | refuse tout de suite les clés précédentes : les appareils en appel se reconnectent (room), ou perdent leur relais dans les 10 minutes (turn) |
