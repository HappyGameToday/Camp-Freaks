"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { requireRole } from "@/lib/require-role";
import { campsiteSchema, type CampsiteInput } from "@/lib/validation/campsite";

export type ActionResult =
  | { success: true; id: string }
  | { success: false; error: string };

export async function createCampsite(input: CampsiteInput): Promise<ActionResult> {
  const user = await requireRole("HOST", "ADMIN");
  const parsed = campsiteSchema.safeParse(input);
  if (!parsed.success) {
    return { success: false, error: parsed.error.issues[0].message };
  }
  const { tags, images, ...data } = parsed.data;

  const campsite = await prisma.campsite.create({
    data: {
      ...data,
      coverImageUrl: images[0],
      hostId: user.id,
      images: {
        create: images.map((url, sortOrder) => ({ url, sortOrder })),
      },
      tags: {
        create: tags.map((name) => ({
          tag: {
            connectOrCreate: { where: { name }, create: { name } },
          },
        })),
      },
    },
  });

  revalidatePath("/host/campsites");
  revalidatePath("/campsites");
  return { success: true, id: campsite.id };
}

export async function updateCampsite(
  campsiteId: string,
  input: CampsiteInput
): Promise<ActionResult> {
  const user = await requireRole("HOST", "ADMIN");
  const parsed = campsiteSchema.safeParse(input);
  if (!parsed.success) {
    return { success: false, error: parsed.error.issues[0].message };
  }

  const existing = await prisma.campsite.findUnique({ where: { id: campsiteId } });
  if (!existing || (existing.hostId !== user.id && user.role !== "ADMIN")) {
    return { success: false, error: "Campsite not found" };
  }

  const { tags, images, ...data } = parsed.data;

  await prisma.campsiteTag.deleteMany({ where: { campsiteId } });
  await prisma.campsiteImage.deleteMany({ where: { campsiteId } });
  await prisma.campsite.update({
    where: { id: campsiteId },
    data: {
      ...data,
      coverImageUrl: images[0],
      images: {
        create: images.map((url, sortOrder) => ({ url, sortOrder })),
      },
      tags: {
        create: tags.map((name) => ({
          tag: {
            connectOrCreate: { where: { name }, create: { name } },
          },
        })),
      },
    },
  });

  revalidatePath("/host/campsites");
  revalidatePath(`/campsites/${campsiteId}`);
  return { success: true, id: campsiteId };
}
