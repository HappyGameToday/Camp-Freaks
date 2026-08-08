import { z } from "zod";

export const campExperienceSchema = z.object({
  title: z.string().min(3, "Title must be at least 3 characters"),
  story: z.string().min(20, "Tell us a bit more — at least 20 characters"),
  experienceDate: z.string().refine((d) => new Date(d) <= new Date(), {
    message: "Experience date can't be in the future",
  }),
  campsiteId: z.string().optional(),
  images: z.array(z.url()).min(1, "Add at least one photo"),
});

export type CampExperienceInput = z.infer<typeof campExperienceSchema>;
