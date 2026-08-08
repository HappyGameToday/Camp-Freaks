import { notFound } from "next/navigation";
import { requireRole } from "@/lib/require-role";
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

export default async function HostCampsiteBookingsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const user = await requireRole("HOST", "ADMIN");

  const campsite = await prisma.campsite.findUnique({
    where: { id },
    include: {
      bookings: {
        orderBy: { checkIn: "asc" },
        include: { camper: true, payment: true },
      },
    },
  });

  if (!campsite || (campsite.hostId !== user.id && user.role !== "ADMIN")) notFound();

  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold">Bookings for {campsite.name}</h1>
      {campsite.bookings.length === 0 ? (
        <p className="text-muted-foreground">No bookings yet for this campsite.</p>
      ) : (
        <div className="rounded-md border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Camper</TableHead>
                <TableHead>Dates</TableHead>
                <TableHead>Guests</TableHead>
                <TableHead>Total</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {campsite.bookings.map((b) => (
                <TableRow key={b.id}>
                  <TableCell className="font-medium">{b.camper.name}</TableCell>
                  <TableCell>
                    {b.checkIn.toLocaleDateString()} – {b.checkOut.toLocaleDateString()}
                  </TableCell>
                  <TableCell>{b.guestCount}</TableCell>
                  <TableCell>RM {(b.totalPriceCents / 100).toFixed(2)}</TableCell>
                  <TableCell>
                    <Badge variant="outline">{b.status}</Badge>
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
