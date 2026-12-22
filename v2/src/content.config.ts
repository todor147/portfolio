import { defineCollection } from "astro:content";
import { z } from "astro/zod";
import { glob } from "astro/loaders";
import { existsSync } from "node:fs";

const yearMonth = z.string().regex(/^\d{4}-(0[1-9]|1[0-2])$/); // YYYY-MM

const experience = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/experience" }),
  schema: z.object({
    title: z.string(),
    employer: z.string(),
    // Compact employer name for tight layouts (the experience timeline); falls back to `employer`.
    employerShort: z.string().optional(),
    // Groups roles on the experience timeline under one workplace; defaults to `employer`.
    workplace: z.string().optional(),
    employerUrl: z.string().url().optional(),
    location: z.string().optional(),
    category: z.enum([
      "software",
      "hospitality",
      "education",
      "lifeguarding",
      "interpretation",
      "delivery",
      "other",
    ]),
    start: yearMonth,
    end: yearMonth.optional(), // omit for current
    current: z.boolean().default(false),
    summary: z.string(),
    icon: z.string().optional(),
    featured: z.boolean().default(false),
  }),
});

const certifications = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/certifications" }),
  schema: z.object({
    title: z.string(),
    issuer: z.string(),
    issuerUrl: z.string().url().optional(),
    issued: yearMonth,
    expires: yearMonth.optional(),
    credentialId: z.string().optional(),
    credentialUrl: z.string().url().optional(),
    category: z.enum(["tech", "hospitality", "safety", "language", "other"]),
    icon: z.string().optional(),
  }),
});

const projects = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/projects" }),
  schema: z.object({
    title: z.string(),
    tagline: z.string(),
    description: z.string(),
    image: z.string().optional(),
    tags: z.array(z.string()),
    stack: z.array(z.string()),
    githubUrl: z.string().url().optional(),
    liveUrl: z.string().url().optional(),
    // Short note shown under the live link.
    liveNote: z.string().optional(),
    featured: z.boolean().default(false),
    order: z.number().default(100),
    problem: z.string().optional(),
    approach: z.string().optional(),
    contribution: z.string().optional(),
    learnings: z.string().optional(),
  }),
});

const volunteering = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/volunteering" }),
  schema: z.object({
    title: z.string(),
    organization: z.string(),
    organizationUrl: z.string().url().optional(),
    start: yearMonth,
    end: yearMonth.optional(),
    summary: z.string(),
  }),
});

const achievements = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/achievements" }),
  schema: z.object({
    title: z.string(),
    issuer: z.string(),
    issuerUrl: z.string().url().optional(),
    awarded: yearMonth,
    summary: z.string(),
  }),
});

const education = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/education" }),
  schema: z.object({
    degree: z.string(),
    institution: z.string(),
    institutionUrl: z.string().url().optional(),
    location: z.string().optional(),
    start: yearMonth,
    end: yearMonth.optional(),
    grade: z.string().optional(),
    activities: z.string().optional(),
    note: z.string().optional(),
    status: z.enum(["completed", "current", "upcoming"]).default("completed"),
    order: z.number().default(100),
  }),
});

const pairings = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/pairings" }),
  schema: z.object({
    dish: z.string(),
    cuisine: z.string().optional(),
    wine: z.string(),
    grape: z.string(),
    region: z.string().optional(),
    example: z.string().optional(),
    rationale: z.string(),
  }),
});

const scenarios = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/scenarios" }),
  schema: z.object({
    title: z.string(),
    severity: z.enum(["critical", "urgent", "serious"]),
    setting: z.string().default("any"),
    danger: z.string(),
    response: z.array(z.string()),
    skills: z.array(z.string()),
    emergency_number: z.string().default("999 / 112"),
    callout: z.string().optional(),
  }),
});

const phrases = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/phrases" }),
  schema: z.object({
    english: z.string(),
    bulgarian: z.string(),
    cyrillic: z.string(),
    pronunciation: z.string(),
    category: z.enum([
      "greetings",
      "restaurant",
      "directions",
      "emergency",
      "everyday",
      "sommelier",
    ]),
    note: z.string().optional(),
  }),
});

const cellar = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/cellar" }),
  schema: z.object({
    name: z.string(),
    producer: z.string(),
    vintage: z.string().optional(),
    variety: z.array(z.string()),
    region: z.string(),
    style: z.enum(["red", "white", "rosé", "orange", "sweet", "sparkling", "spirit"]),
    abv: z.string().optional(),
    note: z.string(),
    awards: z.string().optional(),
    location: z.enum([
      "bulgaria",
      "france",
      "spain",
      "ireland",
      "portugal",
      "austria",
      "italy",
      "hungary",
      "usa",
    ]),
    order: z.number().default(100),
    // Real photo of this exact bottle, when one exists under a licence that
    // permits reuse — falls back to the generic per-style photo otherwise.
    heroImage: z.string().optional(),
    heroCredit: z.string().optional(),
    heroCreditUrl: z.string().url().optional(),
  }),
});

const isoDate = z.string().regex(/^\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/);
// Set by astro.config.mjs in `astro dev` only.
const localTravel = process.env.LOCAL_CONTENT === "1" && existsSync(".local-reference/travel");

const travel = defineCollection({
  loader: glob({
    base: ".",
    pattern: ["src/content/travel/*.md", ...(localTravel ? [".local-reference/travel/*.md"] : [])],
    generateId: ({ entry }) => entry.split("/").at(-1)!.replace(/\.md$/, ""),
  }),
  schema: z.object({
    title: z.string(),
    start: isoDate,
    end: isoDate,
    summary: z.string(),
    description: z.string().max(160),
    draft: z.boolean().default(false),
    mapDescription: z.string(),
    // Places on the map, by key. `route` and stops refer to these keys.
    places: z.record(
      z.string(),
      z.object({
        name: z.string(),
        lat: z.number().min(41.2).max(44.3),
        lon: z.number().min(22.3).max(28.7),
        label: z.enum(["always", "wide", "none"]).default("wide"),
        side: z.enum(["left", "right", "above", "below"]).default("right"),
        dot: z.boolean().default(true),
      }),
    ),
    route: z.array(z.object({ to: z.string(), by: z.enum(["road", "train", "flight"]).default("road") })),
    parts: z.array(
      z.object({
        title: z.string(),
        start: isoDate,
        end: isoDate,
        intro: z.string(),
        stops: z.array(
          z.object({
            name: z.string(),
            text: z.string(),
            status: z.enum(["planned", "done", "skipped", "changed"]).default("done"),
            // Lesson id in the Handbook, for example "m18l8".
            handbook: z.string().regex(/^m\d+l\d+$/).optional(),
            // Exact `producer` value from the cellar collection.
            producer: z.string().optional(),
          }),
        ),
      }),
    ),
    // Files in public/assets/. The page is complete without any.
    photos: z.array(z.object({ src: z.string(), alt: z.string(), caption: z.string().optional() })).default([]),
  }),
});

export const collections = {
  travel,
  experience,
  certifications,
  projects,
  volunteering,
  achievements,
  education,
  pairings,
  scenarios,
  phrases,
  cellar,
};
