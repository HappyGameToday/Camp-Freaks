import Link from "next/link";
import { requireRole } from "@/lib/require-role";
import { prisma } from "@/lib/prisma";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default async function HostCampsitesPage() {
  const user = await requireRole("HOST", "ADMIN");
  const campsites = await prisma.campsite.findMany({
    where: { hostId: user.id },
    orderBy: { createdAt: "desc" },
    include: { _count: { select: { bookings: true } } },
  });

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold">My Campsites</h1>
        <Button asChild>
          <Link href="/host/campsites/new">List a new campsite</Link>
        </Button>
      </div>
      {campsites.length === 0 ? (
        <p className="text-muted-foreground">You have no listed campsites yet.</p>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2">
          {campsites.map((c) => (
            <Card key={c.id}>
              <CardHeader>
                <CardTitle className="text-base">{c.name}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-sm text-muted-foreground">
                <p>
                  {c.town}, {c.state} · {c._count.bookings} booking(s)
                </p>
                <div className="flex gap-3">
                  <Link href={`/host/campsites/${c.id}/edit`} className="text-primary underline">
                    Edit
                  </Link>
                  <Link
                    href={`/host/campsites/${c.id}/bookings`}
                    className="text-primary underline"
                  >
                    Bookings
                  </Link>
                  <Link href={`/campsites/${c.id}`} className="text-primary underline">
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
