import Link from "next/link";
import { requireRole } from "@/lib/require-role";
import { prisma } from "@/lib/prisma";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default async function LenderListingsPage() {
  const user = await requireRole("LENDER", "ADMIN");
  const listings = await prisma.gearListing.findMany({
    where: { lenderId: user.id },
    orderBy: { createdAt: "desc" },
    include: { _count: { select: { rentals: true } } },
  });

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold">My Gear Listings</h1>
        <Button asChild>
          <Link href="/lender/listings/new">List new gear</Link>
        </Button>
      </div>
      {listings.length === 0 ? (
        <p className="text-muted-foreground">You have no gear listings yet.</p>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2">
          {listings.map((l) => (
            <Card key={l.id}>
              <CardHeader>
                <CardTitle className="text-base">{l.title}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-sm text-muted-foreground">
                <p>
                  {l.category} · RM {(l.dailyRateCents / 100).toFixed(2)}/day ·{" "}
                  {l._count.rentals} rental(s)
                </p>
                <div className="flex gap-3">
                  <Link href={`/lender/listings/${l.id}/edit`} className="text-primary underline">
                    Edit
                  </Link>
                  <Link href={`/gear/${l.id}`} className="text-primary underline">
                    View public page
                  </Link>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
