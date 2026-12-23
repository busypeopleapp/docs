import { docsLoader } from '@astrojs/starlight/loaders';
import { docsSchema } from '@astrojs/starlight/schema';
import { z } from 'astro/zod';
import { defineCollection } from 'astro:content';

export const collections = {
    docs: defineCollection({
        loader: docsLoader({
            // server/deploy/turn.synced.md is the page server/deploy/turn.
            generateId: ({ entry }) =>
                entry
                    .replace(/(\.synced)?\.[^./]+$/, '')
                    .replace(/\/index$/, ''),
        }),
        schema: docsSchema({
            extend: z.object({
                // Fingerprint of the English text (see scripts/translations.ts).
                translationOf: z.string().optional(),
            }),
        }),
    }),
};
