import { z } from "zod";

export const quizChoiceSchema = z.object({
  label: z.string().min(1, "Choice text is required"),
  isCorrect: z.boolean().default(false),
});

export const quizQuestionSchema = z
  .object({
    guideEntryId: z.string(),
    prompt: z.string().min(5, "Prompt must be at least 5 characters"),
    explanation: z.string().min(5, "Explanation must be at least 5 characters"),
    choices: z.array(quizChoiceSchema).min(2, "Add at least 2 choices"),
  })
  .refine((data) => data.choices.filter((c) => c.isCorrect).length === 1, {
    message: "Exactly one choice must be marked correct",
    path: ["choices"],
  });

export type QuizQuestionInput = z.infer<typeof quizQuestionSchema>;
