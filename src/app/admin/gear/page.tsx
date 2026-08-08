import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

export default async function AdminGearPage() {
  const listings = await prisma.gearListing.findMany({
    orderBy: { createdAt: "desc" },
    include: { lender: true, _count: { select: { rentals: true } } },
  });

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold">Gear Listings ({listings.length})</h1>
        <Button asChild>
          <Link href="/lender/listings/new">New listing</Link>
        </Button>
      </div>
      {listings.length === 0 ? (
        <p className="text-muted-foreground">No gear listings yet.</p>
      ) : (
        <div className="rounded-md border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Title</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Lender</TableHead>
                <TableHead>Daily rate</TableHead>
                <TableHead>Rentals</TableHead>
                <TableHead>Active</TableHead>
                <TableHead></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {listings.map((l) => (
                <TableRow key={l.id}>
                  <TableCell className="font-medium">{l.title}</TableCell>
                  <TableCell>{l.category}</TableCell>
                  <TableCell>{l.lender.name}</TableCell>
                  <TableCell>RM {(l.dailyRateCents / 100).toFixed(2)}</TableCell>
                  <TableCell>{l._count.rentals}</TableCell>
                  <TableCell>{l.isActive ? "Yes" : "No"}</TableCell>
                  <TableCell>
                    <Button asChild variant="outline" size="sm">
                      <Link href={`/lender/listings/${l.id}/edit`}>Edit</Link>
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
