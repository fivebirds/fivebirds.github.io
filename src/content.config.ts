import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { areaNames, statuses } from './lib/vocab';

// Objects are strict: a misspelt or unknown field fails the build.
// Files starting with an underscore (the templates) are ignored.

const text = z.string().trim().min(1);
const person = z.strictObject({ name: text, role: text.optional(), url: z.url().optional() });

const studies = defineCollection({
  loader: glob({ pattern: '[^_]*.md', base: './src/content/studies' }),
  schema: z
    .strictObject({
      title: text,
      area: z.enum(areaNames),
      status: z.enum(statuses),
      /** The day this entry last changed status. */
      date: z.date(),
      question: text,
      /** Completes "If this works, {who} will be able to {ableTo}." */
      outcome: z.strictObject({ who: text, ableTo: text }).optional(),
      contributors: z.array(person).default([]),
      links: z.array(z.strictObject({ label: text, url: z.url() })).default([]),
    })
    .superRefine((study, ctx) => {
      const need = (field: 'outcome' | 'contributors' | 'links') =>
        ctx.addIssue({
          code: 'custom',
          path: [field],
          message: `"${field}" is required when status is ${study.status}`,
        });
      if (['Running', 'Published'].includes(study.status) && !study.outcome) need('outcome');
      if (study.status === 'Published' && study.contributors.length === 0) need('contributors');
      if (study.status === 'Published' && study.links.length === 0) need('links');
    }),
});

const notes = defineCollection({
  loader: glob({ pattern: '[^_]*.md', base: './src/content/notes' }),
  schema: z.strictObject({
    title: text,
    date: z.date(),
    description: text,
    authors: z.array(person).min(1),
    /** Number of the study this note belongs to, for example "001". */
    study: z.string().regex(/^\d{3}$/).optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { studies, notes };
