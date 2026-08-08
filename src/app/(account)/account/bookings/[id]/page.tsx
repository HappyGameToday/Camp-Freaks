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

const PAYMENT_STATUS_LABELS: Record<string, string> = {
  UNPAID: "Unpaid",
  SIMULATED_SUCCESS: "Paid (simulated)",
  STRIPE_SUCCESS: "Paid",
  FAILED: "Failed",
  REFUNDED: "Refunded",
};

export default async function BookingReceiptPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const user = await requireUser();

  const booking = await prisma.booking.findUnique({
    where: { id },
    include: { campsite: { include: { host: true } }, payment: true },
  });

  if (!booking || booking.camperId !== user.id) notFound();

  const nights = nightsBetween(booking.checkIn, booking.checkOut);
  const rateCents = booking.campsite.pricePerNightCents;

  return (
    <div className="mx-auto max-w-2xl px-4 py-12 print:py-0">
      <div className="mb-6 flex items-center justify-between print:hidden">
        <Link
          href="/account/bookings"
          className="flex items-center gap-1 text-sm font-medium hover:text-primary"
        >
          <ArrowLeft className="size-4" />
          Back to my bookings
        </Link>
        <PrintButton />
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between text-xl">
            Booking Receipt
            <Badge variant="outline">{booking.status}</Badge>
          </CardTitle>
          <p className="text-xs text-muted-foreground">Booking ID: {booking.id}</p>
        </CardHeader>
        <CardContent className="space-y-6 text-sm">
          <div>
            <p className="text-base font-semibold">{booking.campsite.name}</p>
            <p className="text-muted-foreground">
              {booking.campsite.town}, {booking.campsite.state}
            </p>
            <p className="text-muted-foreground">Hosted by {booking.campsite.host.name}</p>
          </div>

          <Separator />

          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-muted-foreground">Check-in</p>
              <p className="font-medium">{booking.checkIn.toLocaleDateString()}</p>
            </div>
            <div>
              <p className="text-muted-foreground">Check-out</p>
              <p className="font-medium">{booking.checkOut.toLocaleDateString()}</p>
            </div>
            <div>
              <p className="text-muted-foreground">Guests</p>
              <p className="font-medium">{booking.guestCount}</p>
            </div>
            <div>
              <p className="text-muted-foreground">Nights</p>
              <p className="font-medium">{nights}</p>
            </div>
          </div>

          <Separator />

          <div className="space-y-1">
            <div className="flex items-center justify-between text-muted-foreground">
              <span>
                RM {(rateCents / 100).toFixed(2)} × {nights} night{nights === 1 ? "" : "s"}
              </span>
              <span>RM {(booking.totalPriceCents / 100).toFixed(2)}</span>
            </div>
            <div className="flex items-center justify-between text-base font-semibold">
              <span>Total paid</span>
              <span>RM {(booking.totalPriceCents / 100).toFixed(2)}</span>
            </div>
          </div>

          <Separator />

          <div>
            <p className="mb-1 font-medium">Payment</p>
            {booking.payment ? (
              <div className="space-y-1 text-muted-foreground">
                <p>
                  Status:{" "}
                  <span className="font-medium text-foreground">
                    {PAYMENT_STATUS_LABELS[booking.payment.status] ?? booking.payment.status}
                  </span>
                </p>
                <p>Provider: {booking.payment.provider}</p>
                {booking.payment.cardBrand && booking.payment.cardLast4 && (
                  <p>
                    Payment method: {booking.payment.cardBrand} ···· {booking.payment.cardLast4}
                  </p>
                )}
                {booking.payment.simulatedNote && <p>{booking.payment.simulatedNote}</p>}
                <p>Booked on: {booking.createdAt.toLocaleString()}</p>
              </div>
            ) : (
              <p className="text-muted-foreground">No payment recorded yet.</p>
            )}
          </div>

          {booking.payment?.buyerName && (
            <>
              <Separator />
              <div>
                <p className="mb-1 font-medium">Billed to</p>
                <p className="text-muted-foreground">{booking.payment.buyerName}</p>
                <p className="whitespace-pre-line text-muted-foreground">
                  {booking.payment.buyerAddress}
                </p>
              </div>
            </>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
