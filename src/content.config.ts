import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * Guides live in src/content/guides as Markdown files. Two kinds:
 *  - kind: practice  -> a practice-area page, shown at /real-estate/<file> or /estate-planning/<file>
 *  - kind: in-depth  -> a longer guide signed by Michele, shown at /guides/<file>
 * Each guide's FAQ is written in the front matter and appears at the bottom of the page.
 */
const guides = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/guides' }),
  schema: z.object({
    title: z.string(),
    /** Shown in Google results and on cards. Aim for 120 to 160 characters. */
    description: z.string(),
    area: z.enum(['real-estate', 'estate-planning']),
    kind: z.enum(['practice', 'in-depth']),
    /** Short label for cards and menus. */
    cardTitle: z.string(),
    /** Lower numbers sort first. */
    order: z.number().default(100),
    /** Which option the consultation form pre-selects from this page (see helpTopics in site.ts). */
    topic: z.string().default('other'),
    /** Show "By Michele Olinsky, Esq." (in-depth guides). */
    signed: z.boolean().default(false),
    /** Something the client still has to confirm about this page. Shows only while DRAFT is on. */
    confirm: z.string().optional(),
    faqs: z
      .array(z.object({ q: z.string(), a: z.string() }))
      .default([]),
  }),
});

export const collections = { guides };
