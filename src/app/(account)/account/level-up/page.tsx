import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { requireRole } from "@/lib/require-role";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { SkillQuizClient } from "@/components/quiz/skill-quiz-client";

const REQUIRED_SHOWCASES = 8;

const LEVEL_LABEL: Record<string, string> = {
  ROOKIE: "Rookie",
  INTERMEDIATE: "Intermediate",
  PROFESSIONAL: "Professional",
};

export default async function LevelUpPage() {
  const user = await requireRole("CAMPER");

  const [showcaseCount, pendingRequest, questions] = await Promise.all([
    prisma.campExperience.count({ where: { userId: user.id } }),
    prisma.levelUpRequest.findFirst({
      where: { userId: user.id, status: "PENDING" },
      orderBy: { createdAt: "desc" },
    }),
    prisma.quizQuestion.findMany({ where: { stage: "LEVEL_UP" }, include: { choices: true } }),
  ]);

  const currentLevel = user.skillLevel ?? "ROOKIE";
  const isMaxLevel = currentLevel === "PROFESSIONAL";
  const eligibleForQuiz = showcaseCount >= REQUIRED_SHOWCASES && !pendingRequest && !isMaxLevel;

  return (
    <div className="mx-auto max-w-2xl px-4 py-12">
      <h1 className="mb-6 text-2xl font-bold">Level Up</h1>

      <Card className="mb-6">
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <span>Your current level</span>
            <Badge>{LEVEL_LABEL[currentLevel]}</Badge>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 text-sm">
          {isMaxLevel ? (
            <p className="text-muted-foreground">
              You&apos;ve reached the highest level — every campsite is unlocked.
            </p>
          ) : (
            <>
              <p>
                Camping showcases: <strong>{showcaseCount}</strong> / {REQUIRED_SHOWCASES}{" "}
                required
              </p>
              {showcaseCount < REQUIRED_SHOWCASES && (
                <Button asChild size="sm">
                  <Link href="/account/showcases/new">Add a showcase</Link>
                </Button>
              )}
              {pendingRequest && (
                <p className="text-muted-foreground">
                  Your request to become{" "}
                  <strong>{LEVEL_LABEL[pendingRequest.proposedLevel]}</strong> is pending admin
                  review.
                </p>
              )}
            </>
          )}
        </CardContent>
      </Card>

      {eligibleForQuiz && (
        <SkillQuizClient
          stage="LEVEL_UP"
          title="Level-Up Quiz"
          description="A harder round of questions. Score high enough and, combined with your showcases, we'll send your level-up request to an admin for review."
          questions={questions.map((q) => ({
            id: q.id,
            prompt: q.prompt,
            choices: q.choices.map((c) => ({ id: c.id, label: c.label })),
          }))}
          continueHref="/account/level-up"
        />
      )}
    </div>
  );
}
