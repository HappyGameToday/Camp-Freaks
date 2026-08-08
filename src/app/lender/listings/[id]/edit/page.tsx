import { notFound } from "next/navigation";
import { requireRole } from "@/lib/require-role";
import { prisma } from "@/lib/prisma";
import { GearForm } from "@/components/gear/gear-form";
import type { GearListingInput } from "@/lib/validation/gear";

export default async function EditGearListingPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const user = await requireRole("LENDER", "ADMIN");

  const [listing, campsites] = await Promise.all([
    prisma.gearListing.findUnique({
      where: { id },
      include: { images: { orderBy: { sortOrder: "asc" } } },
    }),
    prisma.campsite.findMany({ select: { id: true, name: true }, orderBy: { name: "asc" } }),
  ]);

  if (!listing || (listing.lenderId !== user.id && user.role !== "ADMIN")) notFound();

  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold">Edit {listing.title}</h1>
      <GearForm
        listingId={listing.id}
        campsites={campsites}
        defaultValues={{
          title: listing.title,
          description: listing.description,
          category: listing.category as GearListingInput["category"],
          dailyRateCents: listing.dailyRateCents,
          pickupCampsiteId: listing.pickupCampsiteId ?? "",
          images: listing.images.map((i) => i.url),
        }}
      />
    </div>
  );
}
