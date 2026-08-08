import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { CampsiteMapLoader } from "@/components/campsites/campsite-map-loader";
import type { Prisma } from "@prisma/client";

export default async function CampsitesMapPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | undefined }>;
}) {
  const params = await searchParams;
  const state = params.state || undefined;
  const tag = params.tag || undefined;
  const maxPrice = params.maxPrice ? Number(params.maxPrice) : undefined;
  const guests = params.guests ? Number(params.guests) : undefined;

  const where: Prisma.CampsiteWhereInput = {
    ...(state ? { state } : {}),
    ...(maxPrice ? { pricePerNightCents: { lte: maxPrice * 100 } } : {}),
    ...(guests ? { maxGuests: { gte: guests } } : {}),
    ...(tag ? { tags: { some: { tag: { name: tag } } } } : {}),
  };

  const campsites = await prisma.campsite.findMany({
    where,
    select: { id: true, name: true, town: true, state: true, latitude: true, longitude: true, pricePerNightCents: true },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="flex h-[calc(100vh-4rem)] flex-col">
      <div className="flex items-center justify-between border-b bg-card px-4 py-3">
        <Link href="/campsites" className="flex items-center gap-1 text-sm font-medium hover:text-primary">
          <ArrowLeft className="size-4" />
          Back to list
        </Link>
        <p className="text-sm text-muted-foreground">
          {campsites.length} campsite{campsites.length === 1 ? "" : "s"} on the map
        </p>
      </div>
      <div className="flex-1">
        <CampsiteMapLoader campsites={campsites} />
      </div>
    </div>
  );
}
