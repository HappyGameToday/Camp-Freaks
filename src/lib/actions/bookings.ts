"use server";

import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/require-role";
import { bookingSchema, type BookingInput } from "@/lib/validation/campsite";
import { nightsBetween, rangesOverlap } from "@/lib/booking/availability";
import { canBookCampsite } from "@/lib/booking/eligibility";
import { getPaymentProvider } from "@/lib/payments";

export type CreateBookingResult =
  | { success: true; checkoutUrl: string }
  | { success: false; error: string };

export async function createBooking(input: BookingInput): Promise<CreateBookingResult> {
  const user = await requireUser();
  const parsed = bookingSchema.safeParse(input);
  if (!parsed.success) {
    return { success: false, error: parsed.error.issues[0].message };
  }
  const { campsiteId, guestCount } = parsed.data;
  const checkIn = new Date(parsed.data.checkIn);
  const checkOut = new Date(parsed.data.checkOut);

  const campsite = await prisma.campsite.findUnique({ where: { id: campsiteId } });
  if (!campsite) {
    return { success: false, error: "Campsite not found" };
  }
  if (guestCount > campsite.maxGuests) {
    return { success: false, error: `This campsite allows at most ${campsite.maxGuests} guests` };
  }
  if (user.role === "CAMPER" && !canBookCampsite(user.skillLevel, campsite.difficulty)) {
    return {
      success: false,
      error: `This is a ${campsite.difficulty} campsite — level up your camping skill to unlock it.`,
    };
  }

  const nights = nightsBetween(checkIn, checkOut);
  if (nights < 1) {
    return { success: false, error: "Stay must be at least one night" };
  }

  try {
    const booking = await prisma.$transaction(async (tx) => {
      const existingBookings = await tx.booking.findMany({
        where: {
          campsiteId,
          status: { in: ["PENDING", "CONFIRMED"] },
        },
      });

      const hasOverlap = existingBookings.some((b) =>
        rangesOverlap(checkIn, checkOut, b.checkIn, b.checkOut)
      );
      if (hasOverlap) {
        throw new Error("Those dates are no longer available for this campsite");
      }

      return tx.booking.create({
        data: {
          campsiteId,
          camperId: user.id,
          checkIn,
          checkOut,
          guestCount,
          totalPriceCents: nights * campsite.pricePerNightCents,
          status: "PENDING",
        },
      });
    });

    const provider = getPaymentProvider();
    const session = await provider.createCheckoutSession({
      referenceId: booking.id,
      referenceType: "booking",
      amountCents: booking.totalPriceCents,
      description: `${campsite.name} — ${nights} night(s)`,
    });

    return { success: true, checkoutUrl: session.url };
  } catch (err) {
    return {
      success: false,
      error: err instanceof Error ? err.message : "Could not create booking",
    };
  }
}
