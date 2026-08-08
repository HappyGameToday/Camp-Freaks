"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm, useFieldArray } from "react-hook-form";
import { toast } from "sonner";
import type { QuizQuestionInput } from "@/lib/validation/quiz";
import { createQuizQuestion, updateQuizQuestion } from "@/lib/actions/quiz";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

interface FormValues {
  prompt: string;
  explanation: string;
  choices: { label: string }[];
}

export function QuizQuestionForm({
  guideEntryId,
  questionId,
  defaultValues,
  defaultCorrectIndex = 0,
}: {
  guideEntryId: string;
  questionId?: string;
  defaultValues?: Partial<FormValues>;
  defaultCorrectIndex?: number;
}) {
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);
  const [correctIndex, setCorrectIndex] = useState(defaultCorrectIndex);
  const [choicesError, setChoicesError] = useState<string | null>(null);
  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({
    defaultValues: {
      prompt: "",
      explanation: "",
      choices: [{ label: "" }, { label: "" }],
      ...defaultValues,
    },
  });
  const { fields, append, remove } = useFieldArray({ control, name: "choices" });

  const onSubmit = async (values: FormValues) => {
    setChoicesError(null);
    if (correctIndex >= values.choices.length) {
      setChoicesError("Select which choice is correct");
      return;
    }
    const input: QuizQuestionInput = {
      guideEntryId,
      prompt: values.prompt,
      explanation: values.explanation,
      choices: values.choices.map((c, i) => ({
        label: c.label,
        isCorrect: i === correctIndex,
      })),
    };

    setSubmitting(true);
    const result = questionId
      ? await updateQuizQuestion(questionId, input)
      : await createQuizQuestion(input);
    setSubmitting(false);
    if (!result.success) {
      toast.error(result.error);
      return;
    }
    toast.success(questionId ? "Question updated" : "Question added");
    router.push(`/admin/survival/${guideEntryId}`);
    router.refresh();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="max-w-2xl space-y-4">
      <div className="space-y-1">
        <Label htmlFor="prompt">Question prompt</Label>
        <Textarea id="prompt" rows={2} {...register("prompt", { required: true })} />
        {errors.prompt && <p className="text-sm text-destructive">Prompt is required</p>}
      </div>

      <div className="space-y-2">
        <Label>Choices (select the correct one)</Label>
        {fields.map((field, index) => (
          <div key={field.id} className="flex items-center gap-2">
            <input
              type="radio"
              name="correctChoice"
              checked={correctIndex === index}
              onChange={() => setCorrectIndex(index)}
              aria-label={`Mark choice ${index + 1} as correct`}
              className="h-4 w-4 shrink-0"
            />
            <Input
              placeholder={`Choice ${index + 1}`}
              {...register(`choices.${index}.label`, { required: true })}
            />
            {fields.length > 2 && (
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => {
                  remove(index);
                  if (correctIndex >= index && correctIndex > 0) {
                    setCorrectIndex(correctIndex - 1);
                  }
                }}
              >
                Remove
              </Button>
            )}
          </div>
        ))}
        {choicesError && <p className="text-sm text-destructive">{choicesError}</p>}
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={() => append({ label: "" })}
        >
          Add choice
        </Button>
      </div>

      <div className="space-y-1">
        <Label htmlFor="explanation">Explanation (shown after answering)</Label>
        <Textarea id="explanation" rows={3} {...register("explanation", { required: true })} />
        {errors.explanation && (
          <p className="text-sm text-destructive">Explanation is required</p>
        )}
      </div>

      <Button type="submit" disabled={submitting}>
        {submitting ? "Saving..." : questionId ? "Save changes" : "Add question"}
      </Button>
    </form>
  );
}
