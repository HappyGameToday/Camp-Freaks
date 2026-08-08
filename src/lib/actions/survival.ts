"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { requireRole } from "@/lib/require-role";
import { survivalGuideSchema, type SurvivalGuideInput } from "@/lib/validation/survival";
import { writeGuideMdx } from "@/lib/survival/content";

export type ActionResult =
  | { success: true; id: string }
  | { success: false; error: string };

export async function createGuideEntry(input: SurvivalGuideInput): Promise<ActionResult> {
  await requireRole("ADMIN");
  const parsed = survivalGuideSchema.safeParse(input);
  if (!parsed.success) {
    return { success: false, error: parsed.error.issues[0].message };
  }
  const { body, ...data } = parsed.data;

  const existing = await prisma.survivalGuideEntry.findUnique({ where: { slug: data.slug } });
  if (existing) {
    return { success: false, error: "Slug already in use" };
  }

  const entry = await prisma.survivalGuideEntry.create({ data });
  await writeGuideMdx(data.slug, body);

  revalidatePath("/survival");
  revalidatePath("/admin/survival");
  return { success: true, id: entry.id };
}

export async function updateGuideEntry(
  id: string,
  input: SurvivalGuideInput
): Promise<ActionResult> {
  await requireRole("ADMIN");
  const parsed = survivalGuideSchema.safeParse(input);
  if (!parsed.success) {
    return { success: false, error: parsed.error.issues[0].message };
  }
  const { body, ...data } = parsed.data;

  await prisma.survivalGuideEntry.update({ where: { id }, data });
  await writeGuideMdx(data.slug, body);

  revalidatePath("/survival");
  revalidatePath(`/survival/${data.slug}`);
  revalidatePath("/admin/survival");
  return { success: true, id };
}
