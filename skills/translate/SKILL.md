---
name: translate
description: Translate pages of the documentation site and keep translations up to date. Covers `pnpm translations`, the translationOf fingerprint, French wording and typography, and synchronized READMEs. Use when translating a page, when an English page changed, or when adding a language.
---

# Translate

1. Run `pnpm sync`, then `pnpm translations`: it lists the pages without a translation, and the **outdated** ones, whose English text changed since.
2. Write the translation at the same path under the language: `en/server/overview.md` → `fr/server/overview.md`. For a synchronized README, `en/server/deploy/turn.synced.md` → `fr/server/deploy/turn.md`.
3. Keep the structure, the code, the commands and the links. A heading's anchor changes with its text: fix the links to it.
4. Mark it once it says the same as the English page: `pnpm translations fr/server/deploy/turn`. This writes `translationOf` in its frontmatter. Never write it by hand, and never mark a page you didn't compare.
5. Run `pnpm build`, which checks the links.

## French

- "Vous", never "tu".
- Typographic apostrophes (’), « guillemets », and a space before `:`, `;`, `?` and `!`.
- Workspace: espace de travail. Task: tâche. Board: tableau. Milestone: jalon. Chat: discussion. Channel: canal. Call: appel. Use the app's own French labels when it has one.

## Add a language

Add it to `locales` and to every `translations` in `astro.config.mjs`, and to `LANGUAGES` in `scripts/translations.ts`.
