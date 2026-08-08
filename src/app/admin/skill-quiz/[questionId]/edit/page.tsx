import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { SkillQuizQuestionForm } from "@/components/quiz/skill-quiz-question-form";

export default async function EditSkillQuizQuestionPage({
  params,
}: {
  params: Promise<{ questionId: string }>;
}) {
  const { questionId } = await params;
  const question = await prisma.quizQuestion.findUnique({
    where: { id: questionId },
    include: { choices: true },
  });
  if (!question || (question.stage !== "ONBOARDING" && question.stage !== "LEVEL_UP")) {
    notFound();
  }

  const correctIndex = question.choices.findIndex((c) => c.isCorrect);

  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold">Edit quiz question</h1>
      <SkillQuizQuestionForm
        stage={question.stage}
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
