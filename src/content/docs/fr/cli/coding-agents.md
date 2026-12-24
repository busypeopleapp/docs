---
title: Confier bp à un agent de code
description: Laisser Claude Code, Codex, Cursor ou un autre agent lire et modifier votre espace de travail avec bp.
sidebar: { order: 16 }
translationOf: 'c36b3852fefe'
---

Un **agent de code** est un assistant qui travaille dans votre terminal ou votre éditeur de code, et peut lancer des commandes. Avec `bp`, il peut lire une tâche avant de la programmer, puis la commenter ou la terminer.

`bp` lui donne une **compétence** (« skill ») : une fiche qui explique comment se servir de `bp`, quand vous demander d’abord, et ce qu’il ne doit jamais faire.

## Avant de commencer

- [Connectez-vous](../sign-in/) vous-même : l’agent utilise votre session.
- **Il agit à votre place,** avec tous vos droits. Les autres voient votre nom sur ce qu’il écrit.
- **Ce qu’il lit** part vers l’entreprise qui fait fonctionner l’agent. Suivez les règles de votre organisation.

## Installer la compétence

```sh
bp skill add
```

`bp` trouve les agents de votre ordinateur, et demande auxquels l’apprendre, et si c’est pour ce dossier ou partout. En une ligne :

```sh
bp skill add --agent claude --global
```

| Agent                     | Nom        |
| ------------------------- | ---------- |
| Claude Code               | `claude`   |
| Codex                     | `codex`    |
| Cursor                    | `cursor`   |
| Gemini CLI                | `gemini`   |
| GitHub Copilot            | `copilot`  |
| OpenCode                  | `opencode` |
| Ceux qui lisent `.agents` | `agents`   |

`bp skill list` montre où elle est installée.

## Un exemple

Karim demande à son agent : « Lis la tâche 124, corrige le bug qu’elle décrit, puis dis en commentaire ce que tu as changé. » L’agent lit la tâche avec `bp tasks show 124 --json`, travaille, puis demande avant de commenter. Karim accepte, et le commentaire apparaît sous son nom.

## Ce que la compétence dit à l’agent

- Ne jamais attendre une réponse dans une vue en plein écran, et lire les données en JSON.
- Vous demander avant de créer, modifier, publier ou supprimer quoi que ce soit, sauf si vous avez demandé exactement cela.
- Ne jamais montrer ni copier votre jeton.

Ce sont des consignes, pas un verrou : l’agent pourrait quand même faire tout ce que vous pouvez faire. Gardez la confirmation des commandes activée dans votre agent.

## Essayez vous-même

1. Installez la compétence, et ouvrez une nouvelle conversation avec votre agent.
2. Demandez : « Quelles sont mes tâches ouvertes dans BusyPeople ? »
3. Il lance `bp`, et vous donne la liste. Comparez avec `bp tasks mine`.

## Aller plus loin

- **Après une mise à jour de `bp`,** lancez `bp skill update --all` : la compétence contient aussi la liste des commandes. `bp doctor` vous le rappelle.
- **Pour l’enlever :** `bp skill remove --global`. `bp` n’enlève que ce qu’il a écrit.
- **La lire :** `bp skill show`.
- **Un autre moyen :** une application d’IA sans terminal, comme un assistant de discussion, se connecte [par MCP](../../account/connected-apps/), où vous choisissez ce qu’elle peut faire.

## Et ensuite ?

- [Utiliser bp dans des scripts](../scripts/)
- Référence : [`bp skill`](../reference/skill/)
