import Link from "next/link";
import { requireUser } from "@/lib/require-role";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default async function AccountPage() {
  const user = await requireUser();

  return (
    <div className="mx-auto max-w-2xl px-4 py-12">
      <h1 className="mb-6 text-2xl font-bold">My Account</h1>
      <Card>
        <CardHeader>
          <CardTitle>{user.name}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2 text-sm">
          <p className="text-muted-foreground">{user.email}</p>
          <div className="flex gap-2">
            <Badge variant="secondary">{user.role}</Badge>
            {user.role === "CAMPER" && user.skillLevel && (
              <Badge>{user.skillLevel.charAt(0) + user.skillLevel.slice(1).toLowerCase()}</Badge>
            )}
          </div>
        </CardContent>
      </Card>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Link href="/account/bookings" className="rounded-lg border p-4 hover:bg-muted">
          <p className="font-medium">My Bookings</p>
          <p className="text-sm text-muted-foreground">Campsite reservations</p>
        </Link>
        <Link href="/account/rentals" className="rounded-lg border p-4 hover:bg-muted">
          <p className="font-medium">My Rentals</p>
          <p className="text-sm text-muted-foreground">Gear rental requests</p>
        </Link>
        <Link href="/account/orders" className="rounded-lg border p-4 hover:bg-muted">
          <p className="font-medium">My Orders</p>
          <p className="text-sm text-muted-foreground">Shop purchases</p>
        </Link>
        <Link href="/account/checklist" className="rounded-lg border p-4 hover:bg-muted">
          <p className="font-medium">Packing Checklists</p>
          <p className="text-sm text-muted-foreground">Weather-smart lists</p>
        </Link>
        {user.role === "CAMPER" && (
          <>
            <Link
              href={`/campers/${user.id}`}
              className="rounded-lg border p-4 hover:bg-muted"
            >
              <p className="font-medium">My Showcases</p>
              <p className="text-sm text-muted-foreground">Camping trip diary & photos</p>
            </Link>
            <Link href="/account/level-up" className="rounded-lg border p-4 hover:bg-muted">
              <p className="font-medium">Level Up</p>
              <p className="text-sm text-muted-foreground">Unlock harder campsites</p>
            </Link>
          </>
        )}
      </div>
    </div>
  );
}
