import { z } from "zod";

export const NEWS_CATEGORIES = [
  "GEAR_RELEASE",
  "COMMUNITY",
  "COMPETITION",
  "SAFETY_ALERT",
] as const;

export const NEWS_CATEGORY_LABELS: Record<(typeof NEWS_CATEGORIES)[number], string> = {
  GEAR_RELEASE: "Gear Release",
  COMMUNITY: "Community",
  COMPETITION: "Competition",
  SAFETY_ALERT: "Safety Alert",
};

export const newsArticleSchema = z.object({
  slug: z
    .string()
    .min(3)
    .regex(/^[a-z0-9-]+$/, "Slug must be lowercase letters, numbers, and hyphens only"),
  title: z.string().min(5),
  category: z.enum(NEWS_CATEGORIES),
  region: z.string().min(2),
  summary: z.string().min(10),
  body: z.string().min(50),
  coverImageUrl: z.url(),
  authorName: z.string().min(2),
});

export type NewsArticleInput = z.infer<typeof newsArticleSchema>;
