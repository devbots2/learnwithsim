import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const access = z.enum(['free', 'pro']).default('free');

// One file per section. Add a new .md file here = new section. No code change.
const sections = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/sections' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    icon: z.string().default('📘'),
    order: z.number().default(100),
    kind: z.enum(['learning', 'simulation']).default('learning'),
  }),
});

// One file per author. Add a file to add a blogger.
const authors = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/authors' }),
  schema: z.object({
    name: z.string(),
    role: z.string(),
    bio: z.string(),
    links: z.array(z.object({ label: z.string(), url: z.string() })).default([]),
  }),
});

// Blog posts live in src/content/blog/<section-id>/<slug>.md
const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    author: z.string(),            // id of a file in authors/
    section: z.string(),           // id of a file in sections/
    tags: z.array(z.string()).default([]),
    simulation: z.string().optional(), // id of a file in sims/
    access,                         // 'free' | 'pro'
    draft: z.boolean().default(false),
  }),
});

// Simulation metadata. The simulation itself is static HTML.
// free  -> public/sims/free/<id>/index.html
// pro   -> premium-sims/<id>/index.html (never public; served after an access check)
const sims = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/sims' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    section: z.string(),
    access,
    height: z.number().default(640),
  }),
});

export const collections = { sections, authors, blog, sims };
