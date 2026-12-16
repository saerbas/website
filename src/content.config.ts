import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

// Career stations ("Werdegang"). Projects are part of the station they belong to.
const experience = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/experience" }),
  schema: z.object({
    role: z.string(),
    company: z.string(),
    location: z.string().optional(),
    start: z.number().int(),
    // Omit for the current position
    end: z.number().int().optional(),
    summary: z.string(),
    // Short bullet points for stations without separate projects
    highlights: z.array(z.string()).default([]),
    projects: z
      .array(
        z.object({
          title: z.string(),
          // Customer of the project, e.g. "Daimler AG"
          client: z.string().optional(),
          summary: z.string(),
          // Public page about the project (opens in a new tab)
          url: z.url().optional(),
          tags: z.array(z.string()).default([]),
        }),
      )
      .default([]),
    tags: z.array(z.string()).default([]),
  }),
});

// Focus areas ("Schwerpunkte") on the home page
const services = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/services" }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    tags: z.array(z.string()).default([]),
    order: z.number().default(0),
  }),
});

export const collections = { experience, services };
