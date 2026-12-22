import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const stringOrList = z
  .union([z.string(), z.array(z.string())])
  .nullable()
  .optional()
  .transform((v) => {
    if (!v) return [];
    return (Array.isArray(v) ? v : [v]).map((s) => s.trim()).filter(Boolean);
  });

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    categories: stringOrList,
    tags: stringOrList,
    description: z.string().optional(),
    layout: z.string().optional(),
  }),
});

export const collections = { blog };
