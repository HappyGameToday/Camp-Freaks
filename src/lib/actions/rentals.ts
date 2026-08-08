"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { requireUser, requireRole } from "@/lib/require-role";
import { rentalRequestSchema, type RentalRequestInput } from "@/lib/validation/gear";
import { nightsBetween, rangesOverlap } from "@/lib/booking/availability";
import { getPaymentProvider } from "@/lib/payments";
import type { RentalStatus } from "@prisma/client";

const DEPOSIT_RATE = 0.2; // 20% no-show deposit, refunded on pickup or forfeited on no-show

export type CreateRentalResult =
  | { success: true; id: string; checkoutUrl: string }
  | { success: false; error: string };

export async function createRentalRequest(
  input: RentalRequestInput
): Promise<CreateRentalResult> {
  const user = await requireUser();
  const parsed = rentalRequestSchema.safeParse(input);
  if (!parsed.success) {
    return { success: false, error: parsed.error.issues[0].message };
  }
  const { listingId } = parsed.data;
  const startDate = new Date(parsed.data.startDate);
  const endDate = new Date(parsed.data.endDate);

  const listing = await prisma.gearListing.findUnique({ where: { id: listingId } });
  if (!listing || !listing.isActive) {
    return { success: false, error: "Listing not found" };
  }

  const days = nightsBetween(startDate, endDate);
  if (days < 1) {
    return { success: false, error: "Rental must be at least one day" };
  }

  try {
    const rental = await prisma.$transaction(async (tx) => {
      const existing = await tx.rentalBooking.findMany({
        where: {
          listingId,
          status: { in: ["REQUESTED", "ACCEPTED", "ACTIVE"] },
        },
      });
      const hasOverlap = existing.some((r) =>
        rangesOverlap(startDate, endDate, r.startDate, r.endDate)
      );
      if (hasOverlap) {
        throw new Error("Those dates are no longer available for this item");
      }

      const totalPriceCents = days * listing.dailyRateCents;
      const depositCents = Math.round(totalPriceCents * DEPOSIT_RATE);

      return tx.rentalBooking.create({
        data: {
          listingId,
          renterId: user.id,
          startDate,
          endDate,
          totalPriceCents,
          depositCents,
          status: "REQUESTED",
        },
      });
    });

    const provider = getPaymentProvider();
    const session = await provider.createCheckoutSession({
      referenceId: rental.id,
      referenceType: "rental",
      amountCents: rental.depositCents,
      description: `${listing.title} — 20% no-show deposit`,
    });

    revalidatePath("/account/rentals");
    revalidatePath("/lender/rentals");
    return { success: true, id: rental.id, checkoutUrl: session.url };
  } catch (err) {
    return {
      success: false,
      error: err instanceof Error ? err.message : "Could not create rental request",
    };
  }
}

export async function respondToRental(rentalId: string, status: RentalStatus) {
  const user = await requireRole("LENDER", "ADMIN");
  const rental = await prisma.rentalBooking.findUnique({
    where: { id: rentalId },
    include: { listing: true, payment: true },
  });
  if (!rental || (rental.listing.lenderId !== user.id && user.role !== "ADMIN")) {
    throw new Error("Rental not found");
  }

  await prisma.$transaction(async (tx) => {
    await tx.rentalBooking.update({ where: { id: rentalId }, data: { status } });

    // Deposit is refunded if the request is declined outright, or once the camper
    // has actually shown up and collected the gear (ACTIVE). It is left as-is
    // (forfeited) if the lender marks the rental NO_SHOW.
    const shouldRefund = status === "DECLINED" || status === "ACTIVE";
    if (shouldRefund && rental.payment?.status === "SIMULATED_SUCCESS") {
      await tx.payment.update({
        where: { rentalId },
        data: { status: "REFUNDED", simulatedNote: "Deposit refunded" },
      });
    }
  });

  revalidatePath("/lender/rentals");
  revalidatePath("/account/rentals");
}
