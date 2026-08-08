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

export default async function AdminBookingsPage() {
  const bookings = await prisma.booking.findMany({
    orderBy: { createdAt: "desc" },
    include: { campsite: true, camper: true, payment: true },
  });

  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold">Bookings ({bookings.length})</h1>
      {bookings.length === 0 ? (
        <p className="text-muted-foreground">No bookings yet.</p>
      ) : (
        <div className="rounded-md border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Campsite</TableHead>
                <TableHead>Camper</TableHead>
                <TableHead>Dates</TableHead>
                <TableHead>Total</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Payment</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {bookings.map((b) => (
                <TableRow key={b.id}>
                  <TableCell className="font-medium">{b.campsite.name}</TableCell>
                  <TableCell>{b.camper.name}</TableCell>
                  <TableCell>
                    {b.checkIn.toLocaleDateString()} – {b.checkOut.toLocaleDateString()}
                  </TableCell>
                  <TableCell>RM {(b.totalPriceCents / 100).toFixed(2)}</TableCell>
                  <TableCell>
                    <Badge variant="outline">{b.status}</Badge>
                  </TableCell>
                  <TableCell>
                    {b.payment ? (
                      <Badge variant={b.payment.status === "UNPAID" ? "destructive" : "secondary"}>
                        {b.payment.status}
                      </Badge>
                    ) : (
                      <span className="text-muted-foreground">—</span>
                    )}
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
