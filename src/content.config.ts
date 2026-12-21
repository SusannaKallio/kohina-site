import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const bi = z.object({ fi: z.string(), en: z.string() });
const num = z.object({ value: z.string(), label: z.string() });
const quote = z.object({ text: z.string(), who: z.string() });

/** One language version of a reference story: the five-part structure 1.0 Before → 5.0 Insight. */
const story = z.object({
  title: z.string(),
  headline: z.string().optional(), // story-style heading, may contain <em>
  kicker: z.string(),
  summary: z.string(),
  before: z.array(z.string()).default([]),
  change: z.array(z.string()).default([]),
  result: z.array(z.string()).default([]),
  nums: z.array(num).default([]),
  quotes: z.array(quote).default([]),
  insight: z.string().optional(),
  roles: z.array(z.string()).default([]),
  tags: z.array(z.string()).default([]),
  recognition: z.array(z.string()).default([]),
  client: z.string().optional(),
  credits: z.array(z.string()).default([]),
});

const projects = defineCollection({
  loader: glob({ pattern: '*.yaml', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      order: z.number(),
      featured: z.boolean().default(false),
      /** Position in the home page cover slideshow (needs a wide image). Leave out to skip. */
      coverSlide: z.number().optional(),
      published: z.boolean().default(true),
      year: z.string(),
      place: bi,
      area: z.string().optional(),
      pillars: z.array(z.enum(['workplaces', 'commercial', 'architecture'])),
      cover: image(),
      coverAlt: bi,
      wide: image().optional(),
      wideAlt: bi.optional(),
      gallery: z.array(z.object({ src: image(), alt: bi.optional() })).default([]),
      /** CSS object-position for cropping, e.g. "15% 50%" keeps the left side visible. */
      coverFocus: z.string().optional(),
      wideFocus: z.string().optional(),
      /** Home page only: cover slide image and card image, if they differ from wide/cover. */
      homeImage: image().optional(),
      homeImageAlt: bi.optional(),
      homeCard: image().optional(),
      thenNow: z.object({ then: bi, now: bi }).optional(),
      photographer: z.string().optional(),
      fi: story,
      en: story,
    }),
});

/** Smaller projects listed in the index without their own page. */
const archive = defineCollection({
  loader: glob({ pattern: '*.yaml', base: './src/content/archive' }),
  schema: z.object({
    order: z.number(),
    name: z.string(),
    place: bi,
    type: bi,
    year: z.string(),
  }),
});

const stories = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/stories' }),
  schema: z.object({
    lang: z.enum(['fi', 'en']),
    title: z.string(),
    topic: z.string(),
    date: z.coerce.date(),
    summary: z.string(),
    translationOf: z.string().optional(),
  }),
});

export const collections = { projects, archive, stories };
