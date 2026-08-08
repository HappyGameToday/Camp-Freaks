import Link from "next/link";
import { Map } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CampsiteFilters } from "@/components/campsites/campsite-filters";
import { DifficultyBadge } from "@/components/campsites/difficulty-badge";
import type { CampsiteDifficulty, Prisma } from "@prisma/client";

export default async function CampsitesPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | undefined }>;
}) {
  const params = await searchParams;
  const state = params.state || undefined;
  const tag = params.tag || undefined;
  const difficulty = params.difficulty || undefined;
  const maxPrice = params.maxPrice ? Number(params.maxPrice) : undefined;
  const guests = params.guests ? Number(params.guests) : undefined;

  const where: Prisma.CampsiteWhereInput = {
    ...(state ? { state } : {}),
    ...(difficulty ? { difficulty: difficulty as CampsiteDifficulty } : {}),
    ...(maxPrice ? { pricePerNightCents: { lte: maxPrice * 100 } } : {}),
    ...(guests ? { maxGuests: { gte: guests } } : {}),
    ...(tag ? { tags: { some: { tag: { name: tag } } } } : {}),
  };

  const [campsites, states, tags] = await Promise.all([
    prisma.campsite.findMany({
      where,
      include: { tags: { include: { tag: true } } },
      orderBy: { createdAt: "desc" },
    }),
    prisma.campsite.findMany({ distinct: ["state"], select: { state: true } }),
    prisma.tag.findMany({ orderBy: { name: "asc" } }),
  ]);

  const mapQuery = new URLSearchParams(
    Object.entries(params).filter(([, v]) => v) as [string, string][]
  ).toString();

  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <div className="mb-2 flex items-center justify-between">
        <h1 className="text-3xl font-bold">Find a Campsite</h1>
        <Button variant="outline" asChild>
          <Link href={`/campsites/map${mapQuery ? `?${mapQuery}` : ""}`}>
            <Map className="size-4" />
            View map
          </Link>
        </Button>
      </div>
      <p className="mb-8 text-muted-foreground">
        {campsites.length} campsite{campsites.length === 1 ? "" : "s"} across Malaysia
      </p>

      <CampsiteFilters
        states={states.map((s) => s.state)}
        tags={tags.map((t) => t.name)}
      />

      {campsites.length === 0 ? (
        <p className="mt-12 text-center text-muted-foreground">
          No campsites match your filters.
        </p>
      ) : (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {campsites.map((site) => (
            <Link key={site.id} href={`/campsites/${site.id}`}>
              <Card className="h-full overflow-hidden pt-0 transition-shadow hover:shadow-md">
                <div
                  className="relative h-40 w-full bg-cover bg-center"
                  style={{ backgroundImage: `url(${site.coverImageUrl})` }}
                >
                  <div className="absolute left-2 top-2 drop-shadow">
                    <DifficultyBadge level={site.difficulty} />
                  </div>
                </div>
                <CardHeader>
                  <CardTitle>{site.name}</CardTitle>
                  <p className="text-sm text-muted-foreground">
                    {site.town}, {site.state}
                  </p>
                </CardHeader>
                <CardContent>
                  <div className="mb-3 flex flex-wrap gap-1">
                    {site.tags.slice(0, 3).map((t) => (
                      <Badge key={t.tagId} variant="secondary">
                        {t.tag.name}
                      </Badge>
                    ))}
                  </div>
                  <p className="font-semibold text-primary">
                    RM {(site.pricePerNightCents / 100).toFixed(2)} / night
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Up to {site.maxGuests} guests
                  </p>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
