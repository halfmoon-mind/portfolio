import { glob } from 'astro/loaders';
import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';

const blog = defineCollection({
  // Load Markdown and MDX files in the `src/content/blog/` directory.
  loader: glob({ base: './src/content/blog', pattern: '**/*.{md,mdx}' }),
  // Type-check frontmatter using a schema
  schema: z.object({
    title: z.string(),
    description: z.string(),
    // Transform string to Date object
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    heroImage: z.string().optional(),
    tags: z.array(z.string()).optional(),
    lang: z.enum(['ko', 'en']).default('ko'),
    translationKey: z.string().optional(),
  }),
});

const portfolio = defineCollection({
  // Load Markdown and MDX files in the `src/content/portfolio/` directory.
  loader: glob({ base: './src/content/portfolio', pattern: '**/*.{md,mdx}' }),
  // Type-check frontmatter using a schema
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    startDate: z.coerce.date().optional(),
    endDate: z.coerce.date().optional(),
    heroImage: z.string().optional(),
    tags: z.array(z.string()).optional(),
    githubUrl: z.string().optional(),
    liveUrl: z.string().optional(),
    webUrl: z.string().optional(),
    storeUrl: z.string().optional(),
    youtubeUrl: z.string().optional(),
    iosUrl: z.string().optional(),
    androidUrl: z.string().optional(),
    slackUrl: z.string().optional(),
    docUrl: z.string().optional(),
    lang: z.enum(['ko', 'en']).default('ko'),
  }),
});

const til = defineCollection({
  // Load Markdown and MDX files in the `src/content/til/` directory.
  loader: glob({ base: './src/content/til', pattern: '**/*.{md,mdx}' }),
  // Type-check frontmatter using a schema
  schema: z.object({
    title: z.string(),
    description: z.string(),
    // Transform string to Date object
    pubDate: z.coerce.date(),
    tags: z.array(z.string()).optional(),
    heroImage: z.string().optional(),
    lang: z.enum(['ko', 'en']).default('ko'),
  }),
});

const clips = defineCollection({
  loader: glob({ base: './src/content/clips', pattern: '**/*.{md,mdx}' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    sourceUrl: z.url().refine((u) => /^https?:\/\//.test(u), "sourceUrl must be http(s)"),
    sourceTitle: z.string().optional(),
    quote: z.string().optional(),
    tags: z.array(z.string()).optional(),
    heroImage: z.string().optional(),
    lang: z.enum(['ko', 'en']).default('ko'),
  }),
});

export const collections = { blog, portfolio, til, clips };
