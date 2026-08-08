import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { QuizQuestionForm } from "@/components/quiz/quiz-question-form";

export default async function NewQuizQuestionPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const entry = await prisma.survivalGuideEntry.findUnique({ where: { id } });
  if (!entry) notFound();

  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold">Add quiz question — {entry.title}</h1>
      <QuizQuestionForm guideEntryId={entry.id} />
    </div>
  );
}
