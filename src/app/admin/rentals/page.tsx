import { prisma } from "@/lib/prisma";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

export default async function AdminRentalsPage() {
  const rentals = await prisma.rentalBooking.findMany({
    orderBy: { createdAt: "desc" },
    include: { listing: true, renter: true },
  });

  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold">Gear Rentals ({rentals.length})</h1>
      {rentals.length === 0 ? (
        <p className="text-muted-foreground">No rentals yet.</p>
      ) : (
        <div className="rounded-md border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Listing</TableHead>
                <TableHead>Renter</TableHead>
                <TableHead>Dates</TableHead>
                <TableHead>Total</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {rentals.map((r) => (
                <TableRow key={r.id}>
                  <TableCell className="font-medium">{r.listing.title}</TableCell>
                  <TableCell>{r.renter.name}</TableCell>
                  <TableCell>
                    {r.startDate.toLocaleDateString()} – {r.endDate.toLocaleDateString()}
                  </TableCell>
                  <TableCell>RM {(r.totalPriceCents / 100).toFixed(2)}</TableCell>
                  <TableCell>
                    <Badge variant="outline">{r.status}</Badge>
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
