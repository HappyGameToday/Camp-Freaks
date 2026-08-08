import { notFound } from "next/navigation";
import { SkillQuizQuestionForm } from "@/components/quiz/skill-quiz-question-form";

export default async function NewSkillQuizQuestionPage({
  searchParams,
}: {
  searchParams: Promise<{ stage?: string }>;
}) {
  const { stage } = await searchParams;
  if (stage !== "ONBOARDING" && stage !== "LEVEL_UP") notFound();

  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold">
        Add {stage === "ONBOARDING" ? "onboarding" : "level-up"} quiz question
      </h1>
      <SkillQuizQuestionForm stage={stage} />
    </div>
  );
}
