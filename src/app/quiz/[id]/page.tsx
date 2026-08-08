import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { QuizClient } from "@/app/quiz/[id]/client";

export default async function TakeQuizPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const entry = await prisma.survivalGuideEntry.findUnique({
    where: { id },
    include: { quizQuestions: { include: { choices: true } } },
  });
  if (!entry || entry.quizQuestions.length === 0) notFound();

  const questions = entry.quizQuestions.map((q) => ({
    id: q.id,
    prompt: q.prompt,
    choices: q.choices.map((c) => ({ id: c.id, label: c.label })),
  }));

  return (
    <QuizClient
      guideEntryId={entry.id}
      guideTitle={entry.title}
      guideSlug={entry.slug}
      questions={questions}
    />
  );
}
