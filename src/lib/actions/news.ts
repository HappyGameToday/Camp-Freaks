"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { requireRole } from "@/lib/require-role";
import { newsArticleSchema, type NewsArticleInput } from "@/lib/validation/news";

export type ActionResult =
  | { success: true; id: string }
  | { success: false; error: string };

export async function createNewsArticle(input: NewsArticleInput): Promise<ActionResult> {
  await requireRole("ADMIN");
  const parsed = newsArticleSchema.safeParse(input);
  if (!parsed.success) {
    return { success: false, error: parsed.error.issues[0].message };
  }

  const existing = await prisma.newsArticle.findUnique({ where: { slug: parsed.data.slug } });
  if (existing) {
    return { success: false, error: "An article with this slug already exists" };
  }

  const article = await prisma.newsArticle.create({ data: parsed.data });
  revalidatePath("/news");
  revalidatePath("/admin/news");
  return { success: true, id: article.id };
}

export async function updateNewsArticle(
  id: string,
  input: NewsArticleInput
): Promise<ActionResult> {
  await requireRole("ADMIN");
  const parsed = newsArticleSchema.safeParse(input);
  if (!parsed.success) {
    return { success: false, error: parsed.error.issues[0].message };
  }

  await prisma.newsArticle.update({ where: { id }, data: parsed.data });
  revalidatePath("/news");
  revalidatePath(`/news/${parsed.data.slug}`);
  revalidatePath("/admin/news");
  return { success: true, id };
}

export async function deleteNewsArticle(id: string) {
  await requireRole("ADMIN");
  await prisma.newsArticle.delete({ where: { id } });
  revalidatePath("/news");
  revalidatePath("/admin/news");
}
