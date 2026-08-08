import { notFound } from "next/navigation";
import { requireUser } from "@/lib/require-role";
import { prisma } from "@/lib/prisma";
import { RentalCheckoutClient } from "@/app/checkout/simulated/rental/[rentalId]/client";

export default async function RentalCheckoutPage({
  params,
}: {
  params: Promise<{ rentalId: string }>;
}) {
  const { rentalId } = await params;
  const user = await requireUser();

  const rental = await prisma.rentalBooking.findUnique({
    where: { id: rentalId },
    include: { listing: true, payment: true },
  });

  if (!rental || rental.renterId !== user.id) notFound();

  return (
    <RentalCheckoutClient
      rentalId={rental.id}
      listingTitle={rental.listing.title}
      startDate={rental.startDate.toISOString()}
      endDate={rental.endDate.toISOString()}
      totalPriceCents={rental.totalPriceCents}
      depositCents={rental.depositCents}
      alreadyPaid={rental.payment?.status === "SIMULATED_SUCCESS"}
    />
  );
}
