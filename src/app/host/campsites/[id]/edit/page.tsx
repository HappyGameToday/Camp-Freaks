import { notFound } from "next/navigation";
import { requireRole } from "@/lib/require-role";
import { prisma } from "@/lib/prisma";
import { CampsiteForm } from "@/components/campsites/campsite-form";

export default async function EditCampsitePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const user = await requireRole("HOST", "ADMIN");

  const campsite = await prisma.campsite.findUnique({
    where: { id },
    include: {
      tags: { include: { tag: true } },
      images: { orderBy: { sortOrder: "asc" } },
    },
  });

  if (!campsite || (campsite.hostId !== user.id && user.role !== "ADMIN")) notFound();

  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold">Edit {campsite.name}</h1>
      <CampsiteForm
        campsiteId={campsite.id}
        defaultValues={{
          name: campsite.name,
          description: campsite.description,
          state: campsite.state,
          town: campsite.town,
          latitude: campsite.latitude,
          longitude: campsite.longitude,
          pricePerNightCents: campsite.pricePerNightCents,
          maxGuests: campsite.maxGuests,
          amenities: campsite.amenities,
          activities: campsite.activities,
          images: campsite.images.length > 0
            ? campsite.images.map((i) => i.url)
            : [campsite.coverImageUrl],
          tagsCsv: campsite.tags.map((t) => t.tag.name).join(", "),
        }}
      />
    </div>
  );
}
