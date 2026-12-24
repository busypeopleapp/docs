---
title: Utiliser bp dans des scripts
description: Obtenir du JSON, le filtrer, se connecter automatiquement, lire les codes de sortie, et appeler n’importe quelle route de l’API.
sidebar: { order: 14 }
translationOf: '9fb798d538e9'
---

Un **script** est un fichier de commandes que l’ordinateur lance seul. Cette page est pour les personnes qui en écrivent, pour elles-mêmes ou pour un robot comme une CI (le service qui teste et publie des logiciels).

## Obtenir des données plutôt que du texte

Le **JSON** est une façon d’écrire des données que les programmes lisent facilement. Toutes les commandes peuvent en donner :

| Option     | Donne                                                                                          |
| ---------- | ---------------------------------------------------------------------------------------------- |
| `--json`   | Un seul document JSON, une fois que tout est lu                                                |
| `--jsonl`  | Un objet JSON par ligne, dès qu’il arrive : pour les longues listes, et ce qui ne finit jamais |
| `--jq <…>` | Le JSON, filtré par une expression [jq](https://jqlang.org). Inutile d’installer jq            |
| `--quiet`  | Seulement les identifiants                                                                     |
| `-n`       | Du texte simple, avec une tabulation entre les colonnes                                        |

```sh
bp tasks list --project portes-ouvertes --json --jq '.[] | select(.due_date != null) | .name'
```

```text
"Appeler le fleuriste"
"Commander les ballons"
"Prévoir le parking"
```

Quand sa sortie n’est pas un terminal, `bp` donne du texte simple et ne pose pas de question de lui-même. La variable `CI`, que définissent la plupart des robots, a le même effet.

## Dire oui à l’avance

Sans personne pour répondre, `bp` refuse de supprimer quelque chose pour de bon :

```text
bp: c'est irréversible : ajoutez --yes pour continuer
```

Ajoutez `--yes`, une fois que vous savez exactement ce que la commande supprime.

## Savoir si ça a marché

Chaque commande finit par un **code de sortie**, un nombre que le script peut lire. Les erreurs vont sur la sortie d’erreur, à part des données.

| Code | Sens                                           |
| ---- | ---------------------------------------------- |
| 0    | Tout s’est bien passé                          |
| 1    | Une autre erreur                               |
| 2    | La commande est mal écrite : option, valeur    |
| 3    | Non connecté, ou la session est terminée       |
| 4    | Introuvable                                    |
| 5    | Vous n’avez pas le droit                       |
| 6    | Conflit : quelqu’un l’a changé entre-temps     |
| 7    | Le serveur est trop ancien pour cette commande |

```sh
if bp calls current "Journée portes ouvertes" -n > /dev/null; then
  echo "Un appel est en cours"
fi
```

## Se connecter automatiquement

1. Sur votre ordinateur, une fois connecté, obtenez votre jeton :

    ```sh
    bp auth token acme.example.com
    ```

2. Gardez-le dans les secrets de votre robot, jamais dans le code.
3. Donnez deux variables au script :

    | Variable       | Valeur                              |
    | -------------- | ----------------------------------- |
    | `BP_TOKEN`     | Le jeton                            |
    | `BP_WORKSPACE` | L’adresse, comme `acme.example.com` |

> [!CAUTION]
> Toute personne qui a ce jeton agit à votre place, partout où vous le pouvez. S’il fuite, [mettez fin à la session](../your-account/#voir-vos-sessions) dont il vient.

Le jeton est celui de votre session : il cesse de fonctionner quand elle se termine, ou au bout de 31 jours, et `bp` ne le renouvelle pas dans un script. Pour un robot qui doit durer, écrivez une [intégration](../../developers/integrations/), qui a son propre compte et seulement les droits qu’il lui faut.

## Des exemples

**Dire à un canal comment se sont passés les tests :**

```sh
make test | tail -n 1 | bp messages send general
```

**Créer une tâche quand quelque chose échoue :**

```sh
bp tasks create "La sauvegarde a échoué" --project portes-ouvertes --assignee me --due demain
```

**Garder une page chaque nuit :**

```sh
bp docs export "Réunions/Compte rendu de réunion" --output "notes-$(date +%F).md"
```

**Réagir à ce qui arrive,** quand cela arrive :

```sh
bp notifications watch --jsonl | while read -r ligne; do
  echo "$ligne" >> notifications.jsonl
done
```

`bp events stream --jsonl` donne tout ce que reçoivent les applications, pas seulement vos notifications.

## Appeler l’API

L’**API** est la porte par laquelle les programmes parlent au serveur. Ce pour quoi `bp` n’a pas de commande, il peut quand même l’appeler, avec votre session :

```sh
bp api routes post projects                  # trouver une route
bp api describe POST /projects/{id}/tasks    # ce qu’elle prend et répond
bp api ws GET /projects --jq '.list[].name'
bp api ws POST /projects -f name=Site -f private:=true
```

- `-f clé=valeur` envoie un texte, et `-f clé:=valeur` un nombre, `true`, une liste… `-d @fichier.json` envoie un fichier entier.
- `--editor` ouvre un modèle de ce que prend la route, avec une explication de chaque champ.
- `--paginate` lit toutes les pages d’une liste.
- `bp api admin` utilise la session de l’[administration](../administer-an-instance/).

## Aller plus loin

- **Dans une langue fixe :** ajoutez `--lang en`, pour que les messages ne changent pas d’un ordinateur à l’autre. Les noms des champs JSON, eux, ne changent jamais.
- **Réseau lent :** `--timeout 2m`. C’est 30 secondes par défaut.
- **Voir ce qui est échangé :** `--verbose` montre les requêtes. Le jeton est masqué, pas le reste : relisez avant de le partager.

## Et ensuite ?

- [Confier bp à un agent de code](../coding-agents/)
- [Intégrations et robots](../../developers/integrations/)
- Référence : [`bp api`](../reference/api/), [options de toutes les commandes](../reference/#options-de-toutes-les-commandes)
