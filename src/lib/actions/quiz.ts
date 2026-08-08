"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { requireUser, requireRole } from "@/lib/require-role";
import { quizQuestionSchema, type QuizQuestionInput } from "@/lib/validation/quiz";

export type ActionResult =
  | { success: true; id: string }
  | { success: false; error: string };

export async function createQuizQuestion(input: QuizQuestionInput): Promise<ActionResult> {
  await requireRole("ADMIN");
  const parsed = quizQuestionSchema.safeParse(input);
  if (!parsed.success) {
    return { success: false, error: parsed.error.issues[0].message };
  }
  const { guideEntryId, prompt, explanation, choices } = parsed.data;

  const question = await prisma.quizQuestion.create({
    data: {
      guideEntryId,
      prompt,
      explanation,
      choices: { create: choices.map((c) => ({ label: c.label, isCorrect: c.isCorrect })) },
    },
  });

  revalidatePath(`/admin/survival/${guideEntryId}`);
  return { success: true, id: question.id };
}

export async function updateQuizQuestion(
  questionId: string,
  input: QuizQuestionInput
): Promise<ActionResult> {
  await requireRole("ADMIN");
  const parsed = quizQuestionSchema.safeParse(input);
  if (!parsed.success) {
    return { success: false, error: parsed.error.issues[0].message };
  }
  const { guideEntryId, prompt, explanation, choices } = parsed.data;

  await prisma.quizChoice.deleteMany({ where: { questionId } });
  await prisma.quizQuestion.update({
    where: { id: questionId },
    data: {
      prompt,
      explanation,
      choices: { create: choices.map((c) => ({ label: c.label, isCorrect: c.isCorrect })) },
    },
  });

  revalidatePath(`/admin/survival/${guideEntryId}`);
  return { success: true, id: questionId };
}

export async function deleteQuizQuestion(questionId: string, guideEntryId: string) {
  await requireRole("ADMIN");
  await prisma.quizQuestion.delete({ where: { id: questionId } });
  revalidatePath(`/admin/survival/${guideEntryId}`);
}

export interface QuizResult {
  score: number;
  total: number;
  perQuestion: {
    questionId: string;
    chosenChoiceId: string | null;
    correctChoiceId: string;
    correct: boolean;
    explanation: string;
  }[];
}

export async function submitQuizAttempt(
  guideEntryId: string,
  answers: { questionId: string; choiceId: string }[]
): Promise<QuizResult> {
  const user = await requireUser();

  const questions = await prisma.quizQuestion.findMany({
    where: { guideEntryId },
    include: { choices: true },
  });

  const perQuestion = questions.map((q) => {
    const correctChoice = q.choices.find((c) => c.isCorrect)!;
    const answer = answers.find((a) => a.questionId === q.id);
    const correct = answer?.choiceId === correctChoice.id;
    return {
      questionId: q.id,
      chosenChoiceId: answer?.choiceId ?? null,
      correctChoiceId: correctChoice.id,
      correct,
      explanation: q.explanation,
    };
  });

  const score = perQuestion.filter((p) => p.correct).length;

  await prisma.quizAttempt.create({
    data: {
      userId: user.id,
      score,
      totalQuestions: questions.length,
      answersJson: JSON.stringify(perQuestion),
    },
  });

  return { score, total: questions.length, perQuestion };
}
