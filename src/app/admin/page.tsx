import { prisma } from "@/lib/prisma";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default async function AdminOverviewPage() {
  const [
    userCount,
    campsiteCount,
    bookingCount,
    gearCount,
    rentalCount,
    messageCount,
    quizAttemptCount,
    simulatedRevenue,
  ] = await Promise.all([
    prisma.user.count(),
    prisma.campsite.count(),
    prisma.booking.count(),
    prisma.gearListing.count(),
    prisma.rentalBooking.count(),
    prisma.chatMessage.count(),
    prisma.quizAttempt.count(),
    prisma.payment.aggregate({
      _sum: { amountCents: true },
      where: { status: { in: ["SIMULATED_SUCCESS", "STRIPE_SUCCESS"] } },
    }),
  ]);

  const stats = [
    { label: "Users", value: userCount },
    { label: "Campsites", value: campsiteCount },
    { label: "Bookings", value: bookingCount },
    { label: "Gear listings", value: gearCount },
    { label: "Rentals", value: rentalCount },
    { label: "Chat messages", value: messageCount },
    { label: "Quiz attempts", value: quizAttemptCount },
    {
      label: "Revenue (simulated)",
      value: new Intl.NumberFormat("ms-MY", {
        style: "currency",
        currency: "MYR",
      }).format((simulatedRevenue._sum.amountCents ?? 0) / 100),
    },
  ];

  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold">Admin Overview</h1>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.label}>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {stat.label}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold">{stat.value}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
