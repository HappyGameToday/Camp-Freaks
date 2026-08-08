"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import type { NewsArticleInput } from "@/lib/validation/news";
import { NEWS_CATEGORIES, NEWS_CATEGORY_LABELS } from "@/lib/validation/news";
import { createNewsArticle, updateNewsArticle } from "@/lib/actions/news";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export function NewsForm({
  articleId,
  defaultValues,
}: {
  articleId?: string;
  defaultValues?: Partial<NewsArticleInput>;
}) {
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);
  const { register, handleSubmit } = useForm<NewsArticleInput>({
    defaultValues: {
      slug: "",
      title: "",
      category: "GEAR_RELEASE",
      region: "Malaysia",
      summary: "",
      body: "",
      coverImageUrl: "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4",
      authorName: "Camp Freaks Editorial",
      ...defaultValues,
    },
  });

  const onSubmit = async (values: NewsArticleInput) => {
    setSubmitting(true);
    const result = articleId
      ? await updateNewsArticle(articleId, values)
      : await createNewsArticle(values);
    setSubmitting(false);
    if (!result.success) {
      toast.error(result.error);
      return;
    }
    toast.success(articleId ? "Article updated" : "Article created");
    router.push("/admin/news");
    router.refresh();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="max-w-2xl space-y-4">
      <div className="space-y-1">
        <Label htmlFor="title">Title</Label>
        <Input id="title" {...register("title")} />
      </div>

      <div className="space-y-1">
        <Label htmlFor="slug">Slug (URL-friendly, lowercase-with-hyphens)</Label>
        <Input id="slug" {...register("slug")} disabled={!!articleId} />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-1">
          <Label htmlFor="category">Category</Label>
          <select
            id="category"
            {...register("category")}
            className="h-9 w-full rounded-md border border-input bg-background px-3 text-sm"
          >
            {NEWS_CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {NEWS_CATEGORY_LABELS[c]}
              </option>
            ))}
          </select>
        </div>
        <div className="space-y-1">
          <Label htmlFor="region">Region</Label>
          <Input id="region" {...register("region")} />
        </div>
      </div>

      <div className="space-y-1">
        <Label htmlFor="summary">Summary (shown on listing cards)</Label>
        <Textarea id="summary" rows={2} {...register("summary")} />
      </div>

      <div className="space-y-1">
        <Label htmlFor="body">Body (Markdown supported)</Label>
        <Textarea id="body" rows={10} {...register("body")} />
      </div>

      <div className="space-y-1">
        <Label htmlFor="coverImageUrl">Cover image URL</Label>
        <Input id="coverImageUrl" {...register("coverImageUrl")} />
      </div>

      <div className="space-y-1">
        <Label htmlFor="authorName">Author name</Label>
        <Input id="authorName" {...register("authorName")} />
      </div>

      <Button type="submit" disabled={submitting}>
        {submitting ? "Saving..." : articleId ? "Save changes" : "Publish article"}
      </Button>
    </form>
  );
}
