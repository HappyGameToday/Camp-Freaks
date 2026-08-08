import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/require-role";
import { SkillQuizClient } from "@/components/quiz/skill-quiz-client";

export default async function OnboardingQuizPage() {
  await requireUser();

  const questions = await prisma.quizQuestion.findMany({
    where: { stage: "ONBOARDING" },
    include: { choices: true },
  });

  const questionsForClient = questions.map((q) => ({
    id: q.id,
    prompt: q.prompt,
    choices: q.choices.map((c) => ({ id: c.id, label: c.label })),
  }));

  return (
    <SkillQuizClient
      stage="ONBOARDING"
      title="Welcome to Camp Freaks — quick skills check"
      description="Answer these questions about outdoor survival and camping so we can recommend campsites that match your experience level. You can level up later as you gain more real trips under your belt."
      questions={questionsForClient}
      continueHref="/"
    />
  );
}
