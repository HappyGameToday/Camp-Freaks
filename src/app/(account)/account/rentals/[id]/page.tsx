import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { requireUser } from "@/lib/require-role";
import { prisma } from "@/lib/prisma";
import { nightsBetween } from "@/lib/booking/availability";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { PrintButton } from "@/components/account/print-button";

export default async function RentalReceiptPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const user = await requireUser();

  const rental = await prisma.rentalBooking.findUnique({
    where: { id },
    include: { listing: { include: { lender: true, pickupCampsite: true } }, payment: true },
  });

  if (!rental || rental.renterId !== user.id) notFound();

  const days = nightsBetween(rental.startDate, rental.endDate) || 1;
  const rateCents = rental.listing.dailyRateCents;

  const DEPOSIT_LABELS: Record<string, string> = {
    UNPAID: "Not yet paid",
    SIMULATED_SUCCESS: "Held (simulated)",
    STRIPE_SUCCESS: "Held",
    FAILED: "Payment failed",
    REFUNDED: "Refunded",
  };

  return (
    <div className="mx-auto max-w-2xl px-4 py-12 print:py-0">
      <div className="mb-6 flex items-center justify-between print:hidden">
        <Link
          href="/account/rentals"
          className="flex items-center gap-1 text-sm font-medium hover:text-primary"
        >
          <ArrowLeft className="size-4" />
          Back to my rentals
        </Link>
        <PrintButton />
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between text-xl">
            Rental Receipt
            <Badge variant="outline">{rental.status}</Badge>
          </CardTitle>
          <p className="text-xs text-muted-foreground">Rental ID: {rental.id}</p>
        </CardHeader>
        <CardContent className="space-y-6 text-sm">
          <div>
            <p className="text-base font-semibold">{rental.listing.title}</p>
            <p className="text-muted-foreground">Lent by {rental.listing.lender.name}</p>
            <p className="text-muted-foreground">
              Pickup: {rental.listing.pickupCampsite?.name ?? "Arranged directly with the lender"}
            </p>
          </div>

          <Separator />

          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-muted-foreground">Start date</p>
              <p className="font-medium">{rental.startDate.toLocaleDateString()}</p>
            </div>
            <div>
              <p className="text-muted-foreground">End date</p>
              <p className="font-medium">{rental.endDate.toLocaleDateString()}</p>
            </div>
            <div>
              <p className="text-muted-foreground">Days</p>
              <p className="font-medium">{days}</p>
            </div>
            <div>
              <p className="text-muted-foreground">Requested on</p>
              <p className="font-medium">{rental.createdAt.toLocaleDateString()}</p>
            </div>
          </div>

          <Separator />

          <div className="space-y-1">
            <div className="flex items-center justify-between text-muted-foreground">
              <span>
                RM {(rateCents / 100).toFixed(2)} × {days} day{days === 1 ? "" : "s"}
              </span>
              <span>RM {(rental.totalPriceCents / 100).toFixed(2)}</span>
            </div>
            <div className="flex items-center justify-between text-base font-semibold">
              <span>Total</span>
              <span>RM {(rental.totalPriceCents / 100).toFixed(2)}</span>
            </div>
          </div>

          <Separator />

          <div>
            <p className="mb-1 font-medium">No-show deposit</p>
            <div className="space-y-1 text-muted-foreground">
              <p>Amount: RM {(rental.depositCents / 100).toFixed(2)} (20% of total)</p>
              <p>
                Status:{" "}
                <span className="font-medium text-foreground">
                  {rental.payment ? DEPOSIT_LABELS[rental.payment.status] ?? rental.payment.status : "Not yet paid"}
                </span>
              </p>
              {rental.payment?.cardBrand && rental.payment?.cardLast4 && (
                <p>
                  Payment method: {rental.payment.cardBrand} ···· {rental.payment.cardLast4}
                </p>
              )}
            </div>
          </div>

          {rental.payment?.buyerName && (
            <>
              <Separator />
              <div>
                <p className="mb-1 font-medium">Booked by</p>
                <p className="text-muted-foreground">{rental.payment.buyerName}</p>
                <p className="whitespace-pre-line text-muted-foreground">
                  {rental.payment.buyerAddress}
                </p>
              </div>
            </>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
