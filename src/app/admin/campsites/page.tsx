import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { Button } from "@/components/ui/button";
import { DifficultyBadge } from "@/components/campsites/difficulty-badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

export default async function AdminCampsitesPage() {
  const campsites = await prisma.campsite.findMany({
    orderBy: { createdAt: "desc" },
    include: { host: true, _count: { select: { bookings: true } } },
  });

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold">Campsites ({campsites.length})</h1>
        <Button asChild>
          <Link href="/host/campsites/new">New campsite</Link>
        </Button>
      </div>
      {campsites.length === 0 ? (
        <p className="text-muted-foreground">
          No campsites yet — this will populate once hosts list campsites or
          the database is seeded.
        </p>
      ) : (
        <div className="rounded-md border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Host</TableHead>
                <TableHead>State</TableHead>
                <TableHead>Difficulty</TableHead>
                <TableHead>Price/night</TableHead>
                <TableHead>Bookings</TableHead>
                <TableHead></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {campsites.map((c) => (
                <TableRow key={c.id}>
                  <TableCell className="font-medium">
                    <Link href={`/campsites/${c.id}`} className="hover:underline">
                      {c.name}
                    </Link>
                  </TableCell>
                  <TableCell>{c.host.name}</TableCell>
                  <TableCell>{c.state}</TableCell>
                  <TableCell>
                    <DifficultyBadge level={c.difficulty} />
                  </TableCell>
                  <TableCell>RM {(c.pricePerNightCents / 100).toFixed(2)}</TableCell>
                  <TableCell>{c._count.bookings}</TableCell>
                  <TableCell>
                    <Button asChild variant="outline" size="sm">
                      <Link href={`/host/campsites/${c.id}/edit`}>Edit</Link>
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}
    </div>
  );
}
