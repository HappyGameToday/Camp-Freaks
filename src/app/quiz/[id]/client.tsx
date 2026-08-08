"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { CheckCircle2, XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { submitQuizAttempt, type QuizResult } from "@/lib/actions/quiz";
import { toast } from "sonner";

interface Question {
  id: string;
  prompt: string;
  choices: { id: string; label: string }[];
}

export function QuizClient({
  guideEntryId,
  guideTitle,
  guideSlug,
  questions,
}: {
  guideEntryId: string;
  guideTitle: string;
  guideSlug: string;
  questions: Question[];
}) {
  const router = useRouter();
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [result, setResult] = useState<QuizResult | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const allAnswered = questions.every((q) => answers[q.id]);

  const handleSubmit = async () => {
    if (!allAnswered) {
      toast.error("Answer every question before submitting");
      return;
    }
    setSubmitting(true);
    const payload = questions.map((q) => ({ questionId: q.id, choiceId: answers[q.id] }));
    const res = await submitQuizAttempt(guideEntryId, payload);
    setSubmitting(false);
    setResult(res);
    router.refresh();
  };

  return (
    <div className="mx-auto max-w-2xl px-4 py-12">
      <p className="text-sm text-muted-foreground">
        Quiz for{" "}
        <Link href={`/survival/${guideSlug}`} className="text-primary underline">
          {guideTitle}
        </Link>
      </p>
      <h1 className="mb-6 text-2xl font-bold">{guideTitle} Quiz</h1>

      {result && (
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>
              Score: {result.score} / {result.total}
            </CardTitle>
          </CardHeader>
        </Card>
      )}

      <div className="space-y-6">
        {questions.map((q, i) => {
          const perQ = result?.perQuestion.find((p) => p.questionId === q.id);
          return (
            <Card key={q.id}>
              <CardHeader>
                <CardTitle className="text-base">
                  {i + 1}. {q.prompt}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {q.choices.map((c) => {
                  const isSelected = answers[q.id] === c.id;
                  const showCorrect = perQ && c.id === perQ.correctChoiceId;
                  const showWrong = perQ && isSelected && !perQ.correct;
                  return (
                    <button
                      key={c.id}
                      type="button"
                      disabled={!!result}
                      onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: c.id }))}
                      className={`flex w-full items-center justify-between rounded-md border px-3 py-2 text-left text-sm ${
                        isSelected ? "border-primary bg-primary/5" : "hover:bg-muted"
                      } ${showCorrect ? "border-chart-1 bg-chart-1/10" : ""} ${
                        showWrong ? "border-destructive bg-destructive/10" : ""
                      }`}
                    >
                      {c.label}
                      {showCorrect && <CheckCircle2 className="size-4 text-chart-1" />}
                      {showWrong && <XCircle className="size-4 text-destructive" />}
                    </button>
                  );
                })}
                {perQ && (
                  <p className="pt-2 text-sm text-muted-foreground">{perQ.explanation}</p>
                )}
              </CardContent>
            </Card>
          );
        })}
      </div>

      {!result && (
        <Button className="mt-6 w-full" onClick={handleSubmit} disabled={submitting}>
          {submitting ? "Submitting..." : "Submit answers"}
        </Button>
      )}
      {result && (
        <Button className="mt-6 w-full" variant="outline" asChild>
          <Link href="/quiz">Back to quizzes</Link>
        </Button>
      )}
    </div>
  );
}
