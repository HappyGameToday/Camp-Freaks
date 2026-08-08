import Link from "next/link";
import { notFound } from "next/navigation";
import { MapPin } from "lucide-react";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { RentalForm } from "@/components/gear/rental-form";
import { ContactLenderButton } from "@/components/gear/contact-lender-button";
import { ImageGallery } from "@/components/shared/image-gallery";

export default async function GearDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const session = await auth();

  const listing = await prisma.gearListing.findUnique({
    where: { id },
    include: {
      lender: true,
      pickupCampsite: true,
      images: { orderBy: { sortOrder: "asc" } },
      rentals: { where: { status: { in: ["REQUESTED", "ACCEPTED", "ACTIVE"] } } },
    },
  });

  if (!listing) notFound();

  const unavailableRanges = listing.rentals.map((r) => ({ from: r.startDate, to: r.endDate }));

  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      {listing.images.length > 0 && (
        <ImageGallery
          images={listing.images.map((i) => i.url)}
          alt={listing.title}
          heightClassName="h-72"
          className="mb-6"
        />
      )}

      <div className="grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <Badge variant="secondary" className="mb-2">
            {listing.category}
          </Badge>
          <h1 className="text-3xl font-bold">{listing.title}</h1>
          <p className="mt-1 text-muted-foreground">Listed by {listing.lender.name}</p>
          {listing.pickupCampsite ? (
            <Link
              href={`/campsites/${listing.pickupCampsite.id}`}
              className="mt-2 flex w-fit items-center gap-1 text-sm text-primary hover:underline"
            >
              <MapPin className="size-4" />
              Pickup at {listing.pickupCampsite.name}
            </Link>
          ) : (
            <p className="mt-2 flex items-center gap-1 text-sm text-muted-foreground">
              <MapPin className="size-4" />
              Pickup arranged directly with the lender
            </p>
          )}
          <p className="mt-6 whitespace-pre-line leading-relaxed">{listing.description}</p>
        </div>

        <div className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>
                RM {(listing.dailyRateCents / 100).toFixed(2)}{" "}
                <span className="text-sm font-normal text-muted-foreground">/ day</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <RentalForm
                listingId={listing.id}
                dailyRateCents={listing.dailyRateCents}
                unavailableRanges={unavailableRanges}
                isLoggedIn={!!session?.user}
              />
              {session?.user?.id !== listing.lenderId && (
                <ContactLenderButton
                  lenderId={listing.lenderId}
                  listingId={listing.id}
                  isLoggedIn={!!session?.user}
                />
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
