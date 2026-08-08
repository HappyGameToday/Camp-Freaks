import { z } from "zod";
import { quizChoiceSchema } from "@/lib/validation/quiz";

export const skillQuizStageSchema = z.enum(["ONBOARDING", "LEVEL_UP"]);

export const skillQuizQuestionSchema = z
  .object({
    stage: skillQuizStageSchema,
    prompt: z.string().min(5, "Prompt must be at least 5 characters"),
    explanation: z.string().min(5, "Explanation must be at least 5 characters"),
    choices: z.array(quizChoiceSchema).min(2, "Add at least 2 choices"),
  })
  .refine((data) => data.choices.filter((c) => c.isCorrect).length === 1, {
    message: "Exactly one choice must be marked correct",
    path: ["choices"],
  });

export type SkillQuizQuestionInput = z.infer<typeof skillQuizQuestionSchema>;
