import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const posts = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    lang: z.enum(['en', 'tr']).default('en'),
    // Same key in the English and Turkish files links the two versions.
    translationKey: z.string(),
    // Part of the URL: /articles/<urlSlug>/ (same in both languages).
    urlSlug: z.string(),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    // Place in the gimbal series (1, 2, 3...). Breaks ties when two articles share a date.
    part: z.number().optional(),
    tags: z.array(z.string()).default([]),
    // YouTube video ID shown at the end of the post.
    video: z.string().optional(),
    videoTitle: z.string().optional(),
    // draft: true keeps a post off every list, the RSS feed and the sitemap.
    draft: z.boolean().default(false),
    // sample: true marks the layout sample shown in the preview.
    sample: z.boolean().default(false),
  }),
});

export const collections = { posts };
