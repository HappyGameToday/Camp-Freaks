import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DangerBadge } from "@/components/survival/danger-badge";

export default async function QuizIndexPage() {
  const entries = await prisma.survivalGuideEntry.findMany({
    include: { _count: { select: { quizQuestions: true } } },
    orderBy: { createdAt: "asc" },
  });
  const withQuizzes = entries.filter((e) => e._count.quizQuestions > 0);

  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <h1 className="mb-2 text-3xl font-bold">Survival Quizzes</h1>
      <p className="mb-8 text-muted-foreground">
        Test your knowledge before you head into the wild.
      </p>

      {withQuizzes.length === 0 ? (
        <p className="text-muted-foreground">Quizzes are being prepared — check back soon.</p>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {withQuizzes.map((entry) => (
            <Link key={entry.id} href={`/quiz/${entry.id}`}>
              <Card className="h-full transition-shadow hover:shadow-md">
                <CardHeader>
                  <div className="mb-1 flex items-center justify-between">
                    <span className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                      {entry.category}
                    </span>
                    <DangerBadge level={entry.dangerLevel} />
                  </div>
                  <CardTitle className="text-lg">{entry.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    {entry._count.quizQuestions} question(s)
                  </p>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
