import Link from "next/link";
import { requireUser } from "@/lib/require-role";
import { prisma } from "@/lib/prisma";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default async function MyRentalsPage() {
  const user = await requireUser();
  const rentals = await prisma.rentalBooking.findMany({
    where: { renterId: user.id },
    orderBy: { createdAt: "desc" },
    include: { listing: true },
  });

  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="mb-6 text-2xl font-bold">My Gear Rentals</h1>
      {rentals.length === 0 ? (
        <p className="text-muted-foreground">
          No rentals yet. Browse gear listings to rent equipment from other
          campers.
        </p>
      ) : (
        <div className="space-y-4">
          {rentals.map((r) => (
            <Link key={r.id} href={`/account/rentals/${r.id}`}>
              <Card className="transition-shadow hover:shadow-md">
                <CardHeader>
                  <CardTitle className="flex items-center justify-between text-base">
                    {r.listing.title}
                    <Badge variant="outline">{r.status}</Badge>
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-sm text-muted-foreground">
                  <p>
                    {r.startDate.toLocaleDateString()} – {r.endDate.toLocaleDateString()}
                  </p>
                  <p className="mt-1">Total: RM {(r.totalPriceCents / 100).toFixed(2)}</p>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
