import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({
    pattern: '*.md',
    base: './src/content/projects'
  }),

  schema: z.object({
    title: z.string(),
    description: z.string(),
    category: z.string(),
    date: z.coerce.date(),
    status: z.enum(['En cours', 'Terminé', 'Archivé']),
    published: z.boolean().default(false),
    featured: z.boolean().default(false),
    order: z.number().default(0)
  })
});

export const collections = { projects };