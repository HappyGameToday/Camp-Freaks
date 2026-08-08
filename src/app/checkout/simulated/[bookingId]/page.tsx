import { notFound } from "next/navigation";
import { requireUser } from "@/lib/require-role";
import { prisma } from "@/lib/prisma";
import { nightsBetween } from "@/lib/booking/availability";
import { SimulatedCheckoutClient } from "@/app/checkout/simulated/[bookingId]/client";

export default async function SimulatedCheckoutPage({
  params,
}: {
  params: Promise<{ bookingId: string }>;
}) {
  const { bookingId } = await params;
  const user = await requireUser();

  const booking = await prisma.booking.findUnique({
    where: { id: bookingId },
    include: { campsite: true, payment: true },
  });

  if (!booking || booking.camperId !== user.id) notFound();

  return (
    <SimulatedCheckoutClient
      bookingId={booking.id}
      campsiteName={booking.campsite.name}
      campsiteLocation={`${booking.campsite.town}, ${booking.campsite.state}`}
      checkIn={booking.checkIn.toISOString()}
      checkOut={booking.checkOut.toISOString()}
      nights={nightsBetween(booking.checkIn, booking.checkOut)}
      guestCount={booking.guestCount}
      amountCents={booking.totalPriceCents}
      alreadyConfirmed={booking.status === "CONFIRMED"}
    />
  );
}
