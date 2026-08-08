"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { requireRole } from "@/lib/require-role";
import { gearListingSchema, type GearListingInput } from "@/lib/validation/gear";

export type ActionResult =
  | { success: true; id: string }
  | { success: false; error: string };

export async function createGearListing(input: GearListingInput): Promise<ActionResult> {
  const user = await requireRole("LENDER", "ADMIN");
  const parsed = gearListingSchema.safeParse(input);
  if (!parsed.success) {
    return { success: false, error: parsed.error.issues[0].message };
  }
  const { images, pickupCampsiteId, ...data } = parsed.data;

  const listing = await prisma.gearListing.create({
    data: {
      ...data,
      pickupCampsiteId: pickupCampsiteId || null,
      lenderId: user.id,
      images: { create: images.map((url, sortOrder) => ({ url, sortOrder })) },
    },
  });

  revalidatePath("/lender/listings");
  revalidatePath("/gear");
  return { success: true, id: listing.id };
}

export async function updateGearListing(
  listingId: string,
  input: GearListingInput
): Promise<ActionResult> {
  const user = await requireRole("LENDER", "ADMIN");
  const parsed = gearListingSchema.safeParse(input);
  if (!parsed.success) {
    return { success: false, error: parsed.error.issues[0].message };
  }

  const existing = await prisma.gearListing.findUnique({ where: { id: listingId } });
  if (!existing || (existing.lenderId !== user.id && user.role !== "ADMIN")) {
    return { success: false, error: "Listing not found" };
  }

  const { images, pickupCampsiteId, ...data } = parsed.data;

  await prisma.gearImage.deleteMany({ where: { listingId } });
  await prisma.gearListing.update({
    where: { id: listingId },
    data: {
      ...data,
      pickupCampsiteId: pickupCampsiteId || null,
      images: { create: images.map((url, sortOrder) => ({ url, sortOrder })) },
    },
  });

  revalidatePath("/lender/listings");
  revalidatePath(`/gear/${listingId}`);
  return { success: true, id: listingId };
}

export async function setListingActive(listingId: string, isActive: boolean) {
  const user = await requireRole("LENDER", "ADMIN");
  const existing = await prisma.gearListing.findUnique({ where: { id: listingId } });
  if (!existing || (existing.lenderId !== user.id && user.role !== "ADMIN")) {
    throw new Error("Listing not found");
  }
  await prisma.gearListing.update({ where: { id: listingId }, data: { isActive } });
  revalidatePath("/lender/listings");
  revalidatePath("/gear");
}
