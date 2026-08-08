import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { Button } from "@/components/ui/button";
import { deleteQuizQuestion } from "@/lib/actions/quiz";

export default async function SurvivalGuideQuizPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const entry = await prisma.survivalGuideEntry.findUnique({
    where: { id },
    include: { quizQuestions: { include: { choices: true }, orderBy: { createdAt: "asc" } } },
  });
  if (!entry) notFound();

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <div>
          <p className="text-sm text-muted-foreground">
            <Link href="/admin/survival" className="hover:underline">
              Survival Guide
            </Link>{" "}
            / {entry.title}
          </p>
          <h1 className="text-2xl font-bold">Quiz questions ({entry.quizQuestions.length})</h1>
        </div>
        <Button asChild>
          <Link href={`/admin/survival/${entry.id}/questions/new`}>Add question</Link>
        </Button>
      </div>

      {entry.quizQuestions.length === 0 ? (
        <p className="text-muted-foreground">No quiz questions yet for this guide.</p>
      ) : (
        <div className="space-y-4">
          {entry.quizQuestions.map((q) => (
            <div key={q.id} className="rounded-md border p-4">
              <div className="flex items-start justify-between gap-4">
                <p className="font-medium">{q.prompt}</p>
                <div className="flex shrink-0 gap-2">
                  <Button asChild variant="outline" size="sm">
                    <Link href={`/admin/survival/${entry.id}/questions/${q.id}/edit`}>Edit</Link>
                  </Button>
                  <form action={deleteQuizQuestion.bind(null, q.id, entry.id)}>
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
