"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { requireUser, requireRole } from "@/lib/require-role";
import {
  skillQuizQuestionSchema,
  type SkillQuizQuestionInput,
} from "@/lib/validation/skill-quiz";
import { scoreToLevel } from "@/lib/skill-quiz/scoring";
import type { LevelUpStatus, QuizStage, SkillLevel } from "@prisma/client";

const REQUIRED_SHOWCASES = 8;
const SKILL_RANK: Record<SkillLevel, number> = { ROOKIE: 1, INTERMEDIATE: 2, PROFESSIONAL: 3 };

export type ActionResult =
  | { success: true; id: string }
  | { success: false; error: string };

// ---------- Admin question CRUD (mirrors src/lib/actions/quiz.ts, keyed by stage) ----------

export async function createSkillQuizQuestion(input: SkillQuizQuestionInput): Promise<ActionResult> {
  await requireRole("ADMIN");
  const parsed = skillQuizQuestionSchema.safeParse(input);
  if (!parsed.success) {
    return { success: false, error: parsed.error.issues[0].message };
  }
  const { stage, prompt, explanation, choices } = parsed.data;

  const question = await prisma.quizQuestion.create({
    data: {
      stage,
      prompt,
      explanation,
      choices: { create: choices.map((c) => ({ label: c.label, isCorrect: c.isCorrect })) },
    },
  });

  revalidatePath("/admin/skill-quiz");
  return { success: true, id: question.id };
}

export async function updateSkillQuizQuestion(
  questionId: string,
  input: SkillQuizQuestionInput
): Promise<ActionResult> {
  await requireRole("ADMIN");
  const parsed = skillQuizQuestionSchema.safeParse(input);
  if (!parsed.success) {
    return { success: false, error: parsed.error.issues[0].message };
  }
  const { prompt, explanation, choices } = parsed.data;

  await prisma.quizChoice.deleteMany({ where: { questionId } });
  await prisma.quizQuestion.update({
    where: { id: questionId },
    data: {
      prompt,
      explanation,
      choices: { create: choices.map((c) => ({ label: c.label, isCorrect: c.isCorrect })) },
    },
  });

  revalidatePath("/admin/skill-quiz");
  return { success: true, id: questionId };
}

export async function deleteSkillQuizQuestion(questionId: string) {
  await requireRole("ADMIN");
  await prisma.quizQuestion.delete({ where: { id: questionId } });
  revalidatePath("/admin/skill-quiz");
}

// ---------- Taking the onboarding / level-up quiz ----------

export interface SkillQuizResult {
  score: number;
  total: number;
  resultLevel: SkillLevel;
  perQuestion: {
    questionId: string;
    chosenChoiceId: string | null;
    correctChoiceId: string;
    correct: boolean;
    explanation: string;
  }[];
  levelUp?:
    | { created: true }
    | { created: false; reason: string };
}

export async function submitSkillQuiz(
  stage: Extract<QuizStage, "ONBOARDING" | "LEVEL_UP">,
  answers: { questionId: string; choiceId: string }[]
): Promise<SkillQuizResult> {
  const user = await requireUser();

  const questions = await prisma.quizQuestion.findMany({
    where: { stage },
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
  const resultLevel = scoreToLevel(score, questions.length);

  const attempt = await prisma.quizAttempt.create({
    data: {
      userId: user.id,
      stage,
      score,
      totalQuestions: questions.length,
      resultLevel,
      answersJson: JSON.stringify(perQuestion),
    },
  });

  let levelUp: SkillQuizResult["levelUp"];

  if (stage === "ONBOARDING") {
    await prisma.user.update({ where: { id: user.id }, data: { skillLevel: resultLevel } });
  } else {
    const currentLevel = user.skillLevel ?? "ROOKIE";
    if (SKILL_RANK[resultLevel] <= SKILL_RANK[currentLevel]) {
      levelUp = {
        created: false,
        reason: `Your quiz result (${resultLevel.toLowerCase()}) doesn't rank higher than your current level (${currentLevel.toLowerCase()}).`,
      };
    } else {
      const showcaseCount = await prisma.campExperience.count({ where: { userId: user.id } });
      if (showcaseCount < REQUIRED_SHOWCASES) {
        levelUp = {
          created: false,
          reason: `You need at least ${REQUIRED_SHOWCASES} camping showcases to request a level up (you have ${showcaseCount}).`,
        };
      } else {
        await prisma.levelUpRequest.create({
          data: {
            userId: user.id,
            proposedLevel: resultLevel,
            quizAttemptId: attempt.id,
          },
        });
        levelUp = { created: true };
      }
    }
  }

  revalidatePath("/account");
  revalidatePath("/account/level-up");

  return { score, total: questions.length, resultLevel, perQuestion, levelUp };
}

// ---------- Admin review of level-up requests ----------

export async function respondToLevelUpRequest(
  requestId: string,
  status: Extract<LevelUpStatus, "APPROVED" | "REJECTED">,
  adminNote?: string
) {
  await requireRole("ADMIN");
  const request = await prisma.levelUpRequest.findUnique({ where: { id: requestId } });
  if (!request || request.status !== "PENDING") {
    throw new Error("Level-up request not found or already reviewed");
  }

  await prisma.$transaction(async (tx) => {
    await tx.levelUpRequest.update({
      where: { id: requestId },
      data: { status, adminNote, reviewedAt: new Date() },
    });
    if (status === "APPROVED") {
      await tx.user.update({
        where: { id: request.userId },
        data: { skillLevel: request.proposedLevel },
      });
    }
  });

  revalidatePath("/admin/level-up-requests");
}
