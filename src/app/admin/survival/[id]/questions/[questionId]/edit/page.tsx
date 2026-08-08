import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { QuizQuestionForm } from "@/components/quiz/quiz-question-form";

export default async function EditQuizQuestionPage({
  params,
}: {
  params: Promise<{ id: string; questionId: string }>;
}) {
  const { id, questionId } = await params;
  const [entry, question] = await Promise.all([
    prisma.survivalGuideEntry.findUnique({ where: { id } }),
    prisma.quizQuestion.findUnique({
      where: { id: questionId },
      include: { choices: true },
    }),
  ]);
  if (!entry || !question || question.guideEntryId !== entry.id) notFound();

  const correctIndex = question.choices.findIndex((c) => c.isCorrect);

  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold">Edit quiz question — {entry.title}</h1>
      <QuizQuestionForm
        guideEntryId={entry.id}
        questionId={question.id}
        defaultCorrectIndex={correctIndex === -1 ? 0 : correctIndex}
        defaultValues={{
          prompt: question.prompt,
          explanation: question.explanation,
          choices: question.choices.map((c) => ({ label: c.label })),
        }}
      />
    </div>
  );
}
