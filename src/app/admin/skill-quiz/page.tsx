import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { Button } from "@/components/ui/button";
import { deleteSkillQuizQuestion } from "@/lib/actions/skill-quiz";

function QuestionSection({
  stage,
  title,
  description,
  questions,
}: {
  stage: "ONBOARDING" | "LEVEL_UP";
  title: string;
  description: string;
  questions: { id: string; prompt: string; choices: { id: string; label: string; isCorrect: boolean }[] }[];
}) {
  return (
    <div className="mb-10">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold">{title} ({questions.length})</h2>
          <p className="text-sm text-muted-foreground">{description}</p>
        </div>
        <Button asChild>
          <Link href={`/admin/skill-quiz/new?stage=${stage}`}>Add question</Link>
        </Button>
      </div>

      {questions.length === 0 ? (
        <p className="text-muted-foreground">No questions yet.</p>
      ) : (
        <div className="space-y-4">
          {questions.map((q) => (
            <div key={q.id} className="rounded-md border p-4">
              <div className="flex items-start justify-between gap-4">
                <p className="font-medium">{q.prompt}</p>
                <div className="flex shrink-0 gap-2">
                  <Button asChild variant="outline" size="sm">
                    <Link href={`/admin/skill-quiz/${q.id}/edit?stage=${stage}`}>Edit</Link>
                  </Button>
                  <form action={deleteSkillQuizQuestion.bind(null, q.id)}>
                    <Button type="submit" variant="ghost" size="sm">
                      Delete
                    </Button>
                  </form>
                </div>
              </div>
              <ul className="mt-2 space-y-1 text-sm text-muted-foreground">
                {q.choices.map((c) => (
                  <li key={c.id} className={c.isCorrect ? "font-medium text-primary" : ""}>
                    {c.isCorrect ? "✓ " : "– "}
                    {c.label}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default async function AdminSkillQuizPage() {
  const [onboarding, levelUp] = await Promise.all([
    prisma.quizQuestion.findMany({
      where: { stage: "ONBOARDING" },
      include: { choices: true },
      orderBy: { createdAt: "asc" },
    }),
    prisma.quizQuestion.findMany({
      where: { stage: "LEVEL_UP" },
      include: { choices: true },
      orderBy: { createdAt: "asc" },
    }),
  ]);

  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold">Skill Assessment Quizzes</h1>
      <QuestionSection
        stage="ONBOARDING"
        title="Onboarding Quiz"
        description="Shown to every new Camper before they can use the site. Aim for ~20 questions."
        questions={onboarding}
      />
      <QuestionSection
        stage="LEVEL_UP"
        title="Level-Up Quiz"
        description="Shown to Campers requesting a level upgrade, once they have 8+ showcases."
        questions={levelUp}
      />
    </div>
  );
}
