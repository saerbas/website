import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

// Abstract placeholder artworks rendered by CoverArt.astro until real images exist.
export const coverArts = ["orbit", "grid", "nodes", "wave", "stack"] as const;

const projects = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/projects" }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      summary: z.string(),
      // Employer or client shown on cards, e.g. "adesso SE"
      client: z.string().optional(),
      tags: z.array(z.string()).default([]),
      year: z.number().int(),
      // Shown on the home page; the /projekte overview lists all projects
      featured: z.boolean().default(false),
      repoUrl: z.url().optional(),
      liveUrl: z.url().optional(),
      order: z.number().default(0),
      // Real cover image (relative path, e.g. ./cover.jpg). Falls back to `art`.
      image: image().optional(),
      imageAlt: z.string().optional(),
      art: z.enum(coverArts).default("grid"),
    }),
});

const experience = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/experience" }),
  schema: z.object({
    role: z.string(),
    company: z.string(),
    start: z.number().int(),
    // Omit for the current position
    end: z.number().int().optional(),
    summary: z.string(),
  }),
});

const services = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/services" }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    tags: z.array(z.string()).default([]),
    art: z.enum(coverArts),
    order: z.number().default(0),
  }),
});

export const collections = { projects, experience, services };
