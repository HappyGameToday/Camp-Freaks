"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { requireRole } from "@/lib/require-role";
import { campExperienceSchema, type CampExperienceInput } from "@/lib/validation/experience";

export type ActionResult =
  | { success: true; id: string }
  | { success: false; error: string };

export async function createCampExperience(input: CampExperienceInput): Promise<ActionResult> {
  const user = await requireRole("CAMPER");
  const parsed = campExperienceSchema.safeParse(input);
  if (!parsed.success) {
    return { success: false, error: parsed.error.issues[0].message };
  }
  const { images, campsiteId, experienceDate, ...data } = parsed.data;

  const experience = await prisma.campExperience.create({
    data: {
      ...data,
      userId: user.id,
      campsiteId: campsiteId || null,
      experienceDate: new Date(experienceDate),
      images: { create: images.map((url, sortOrder) => ({ url, sortOrder })) },
    },
  });

  revalidatePath("/community");
  revalidatePath(`/campers/${user.id}`);
  revalidatePath("/account/level-up");
  return { success: true, id: experience.id };
}

export async function deleteCampExperience(experienceId: string) {
  const user = await requireRole("CAMPER", "ADMIN");
  const existing = await prisma.campExperience.findUnique({ where: { id: experienceId } });
  if (!existing || (existing.userId !== user.id && user.role !== "ADMIN")) {
    throw new Error("Showcase not found");
  }
  await prisma.campExperience.delete({ where: { id: experienceId } });
  revalidatePath("/community");
  revalidatePath(`/campers/${existing.userId}`);
}
