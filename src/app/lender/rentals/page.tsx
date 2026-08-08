import { requireRole } from "@/lib/require-role";
import { prisma } from "@/lib/prisma";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { RentalResponseButtons } from "@/components/gear/rental-response-buttons";
import { RentalPickupButtons } from "@/components/gear/rental-pickup-buttons";

const DEPOSIT_LABELS: Record<string, string> = {
  UNPAID: "Deposit not yet paid",
  SIMULATED_SUCCESS: "Deposit held",
  STRIPE_SUCCESS: "Deposit held",
  FAILED: "Deposit payment failed",
  REFUNDED: "Deposit refunded",
};

export default async function LenderRentalsPage() {
  const user = await requireRole("LENDER", "ADMIN");
  const rentals = await prisma.rentalBooking.findMany({
    where: { listing: { lenderId: user.id } },
    orderBy: { createdAt: "desc" },
    include: { listing: true, renter: true, payment: true },
  });

  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold">Incoming Rental Requests</h1>
      {rentals.length === 0 ? (
        <p className="text-muted-foreground">No rental requests yet.</p>
      ) : (
        <div className="space-y-4">
          {rentals.map((r) => (
            <Card key={r.id}>
              <CardHeader>
                <CardTitle className="flex items-center justify-between text-base">
                  {r.listing.title}
                  <Badge variant="outline">{r.status}</Badge>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-sm text-muted-foreground">
                <p>Requested by {r.renter.name}</p>
                <p>
                  {r.startDate.toLocaleDateString()} – {r.endDate.toLocaleDateString()} · RM{" "}
                  {(r.totalPriceCents / 100).toFixed(2)}
                </p>
                <p>
                  Deposit RM {(r.depositCents / 100).toFixed(2)} —{" "}
                  {r.payment ? DEPOSIT_LABELS[r.payment.status] ?? r.payment.status : "Deposit not yet paid"}
                </p>
                {r.status === "REQUESTED" && <RentalResponseButtons rentalId={r.id} />}
                {r.status === "ACCEPTED" && <RentalPickupButtons rentalId={r.id} />}
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
