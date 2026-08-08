"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import type { SurvivalGuideInput } from "@/lib/validation/survival";
import { SURVIVAL_CATEGORIES, DANGER_LEVELS } from "@/lib/validation/survival";
import { createGuideEntry, updateGuideEntry } from "@/lib/actions/survival";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export function SurvivalGuideForm({
  entryId,
  defaultValues,
}: {
  entryId?: string;
  defaultValues?: Partial<SurvivalGuideInput>;
}) {
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SurvivalGuideInput>({
    defaultValues: {
      slug: "",
      title: "",
      category: "Fire",
      dangerLevel: "SAFE",
      summary: "",
      coverImageUrl: "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4",
      body: "",
      ...defaultValues,
    },
  });

  const onSubmit = async (values: SurvivalGuideInput) => {
    setSubmitting(true);
    const result = entryId
      ? await updateGuideEntry(entryId, values)
      : await createGuideEntry(values);
    setSubmitting(false);
    if (!result.success) {
      toast.error(result.error);
      return;
    }
    toast.success(entryId ? "Guide updated" : "Guide created");
    router.push("/admin/survival");
    router.refresh();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="max-w-2xl space-y-4">
      <div className="space-y-1">
        <Label htmlFor="title">Title</Label>
        <Input id="title" {...register("title")} />
        {errors.title && <p className="text-sm text-destructive">{errors.title.message}</p>}
      </div>

      <div className="space-y-1">
        <Label htmlFor="slug">Slug (matches content/survival/&lt;slug&gt;.mdx)</Label>
        <Input id="slug" {...register("slug")} disabled={!!entryId} />
        {errors.slug && <p className="text-sm text-destructive">{errors.slug.message}</p>}
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-1">
          <Label htmlFor="category">Category</Label>
          <select
            id="category"
            {...register("category")}
            className="h-9 w-full rounded-md border border-input bg-background px-3 text-sm"
          >
            {SURVIVAL_CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>
        <div className="space-y-1">
          <Label htmlFor="dangerLevel">Danger level</Label>
          <select
            id="dangerLevel"
            {...register("dangerLevel")}
            className="h-9 w-full rounded-md border border-input bg-background px-3 text-sm"
          >
            {DANGER_LEVELS.map((d) => (
              <option key={d} value={d}>
                {d}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="space-y-1">
        <Label htmlFor="summary">Summary (shown on listing cards)</Label>
        <Textarea id="summary" rows={2} {...register("summary")} />
        {errors.summary && <p className="text-sm text-destructive">{errors.summary.message}</p>}
      </div>

      <div className="space-y-1">
        <Label htmlFor="body">Guide content (Markdown/MDX)</Label>
        <Textarea id="body" rows={16} className="font-mono text-sm" {...register("body")} />
        {errors.body && <p className="text-sm text-destructive">{errors.body.message}</p>}
      </div>

      <div className="space-y-1">
        <Label htmlFor="coverImageUrl">Cover image URL</Label>
        <Input id="coverImageUrl" {...register("coverImageUrl")} />
        {errors.coverImageUrl && (
          <p className="text-sm text-destructive">{errors.coverImageUrl.message}</p>
        )}
      </div>

      <Button type="submit" disabled={submitting}>
        {submitting ? "Saving..." : entryId ? "Save changes" : "Create guide"}
      </Button>
    </form>
  );
}
