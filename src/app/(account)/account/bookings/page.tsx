import Link from "next/link";
import { requireUser } from "@/lib/require-role";
import { prisma } from "@/lib/prisma";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default async function MyBookingsPage() {
  const user = await requireUser();
  const bookings = await prisma.booking.findMany({
    where: { camperId: user.id },
    orderBy: { createdAt: "desc" },
    include: { campsite: true, payment: true },
  });

  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="mb-6 text-2xl font-bold">My Bookings</h1>
      {bookings.length === 0 ? (
        <p className="text-muted-foreground">
          No bookings yet. Browse campsites to make your first reservation.
        </p>
      ) : (
        <div className="space-y-4">
          {bookings.map((b) => (
            <Card key={b.id}>
              <CardHeader>
                <CardTitle className="flex items-center justify-between text-base">
                  {b.campsite.name}
                  <Badge variant="outline">{b.status}</Badge>
                </CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground">
                <p>
                  {b.checkIn.toLocaleDateString()} – {b.checkOut.toLocaleDateString()} ·{" "}
                  {b.guestCount} guest(s)
                </p>
                <p className="mt-1">
                  Total: RM {(b.totalPriceCents / 100).toFixed(2)} ·{" "}
                  {b.payment ? b.payment.status : "UNPAID"}
                </p>
                <Button asChild variant="outline" size="sm" className="mt-3">
                  <Link href={`/account/bookings/${b.id}`}>View receipt</Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
