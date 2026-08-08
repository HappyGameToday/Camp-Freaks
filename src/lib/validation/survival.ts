import { z } from "zod";

export const SURVIVAL_CATEGORIES = [
  "Water",
  "Fire",
  "Foraging",
  "Wildlife",
  "Regulations",
] as const;

export const DANGER_LEVELS = ["SAFE", "CAUTION", "DANGER", "DEADLY"] as const;

export const survivalGuideSchema = z.object({
  slug: z
    .string()
    .min(3)
    .regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, "Use lowercase letters, numbers, and hyphens only"),
  title: z.string().min(3),
  category: z.enum(SURVIVAL_CATEGORIES),
  dangerLevel: z.enum(DANGER_LEVELS),
  summary: z.string().min(10),
  coverImageUrl: z.url(),
  body: z.string().min(20, "Guide content must be at least 20 characters"),
});

export type SurvivalGuideInput = z.infer<typeof survivalGuideSchema>;
