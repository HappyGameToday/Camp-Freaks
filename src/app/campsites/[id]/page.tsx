import Link from "next/link";
import { notFound } from "next/navigation";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { WeatherWidget } from "@/components/campsites/weather-widget";
import { BookingForm } from "@/components/campsites/booking-form";
import { CampsiteMapLoader } from "@/components/campsites/campsite-map-loader";
import { ImageGallery } from "@/components/shared/image-gallery";
import { DifficultyBadge } from "@/components/campsites/difficulty-badge";
import { canBookCampsite } from "@/lib/booking/eligibility";

export default async function CampsiteDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const session = await auth();

  const campsite = await prisma.campsite.findUnique({
    where: { id },
    include: {
      host: true,
      images: { orderBy: { sortOrder: "asc" } },
      tags: { include: { tag: true } },
      bookings: {
        where: { status: { in: ["PENDING", "CONFIRMED"] } },
      },
      experiences: {
        orderBy: { createdAt: "desc" },
        include: {
          user: { select: { id: true, name: true } },
          images: { orderBy: { sortOrder: "asc" }, take: 1 },
        },
      },
    },
  });

  if (!campsite) notFound();

  const amenities = campsite.amenities
    .split(",")
    .map((a) => a.trim())
    .filter(Boolean);

  const activities = campsite.activities
    .split(",")
    .map((a) => a.trim())
    .filter(Boolean);

  const bookedRanges = campsite.bookings.map((b) => ({ from: b.checkIn, to: b.checkOut }));

  const isCamper = session?.user?.role === "CAMPER";
  const eligible = !isCamper || canBookCampsite(session?.user?.skillLevel, campsite.difficulty);

  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <ImageGallery
        images={
          campsite.images.length > 0
            ? campsite.images.map((i) => i.url)
            : [campsite.coverImageUrl]
        }
        alt={campsite.name}
        heightClassName="h-72"
        className="mb-6"
      />

      <div className="grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="text-3xl font-bold">{campsite.name}</h1>
            <DifficultyBadge level={campsite.difficulty} size="lg" />
          </div>
          <p className="mt-1 text-muted-foreground">
            {campsite.town}, {campsite.state} · Hosted by {campsite.host.name}
          </p>

          <div className="mt-4 flex flex-wrap gap-2">
            {campsite.tags.map((t) => (
              <Badge key={t.tagId} variant="secondary">
                {t.tag.name}
              </Badge>
            ))}
          </div>

          <p className="mt-6 whitespace-pre-line leading-relaxed">
            {campsite.description}
          </p>

          <div className="mt-6">
            <h2 className="mb-2 font-semibold">Amenities</h2>
            <div className="flex flex-wrap gap-2">
              {amenities.map((a) => (
                <Badge key={a} variant="outline">
                  {a}
                </Badge>
              ))}
            </div>
          </div>

          {activities.length > 0 && (
            <div className="mt-6">
              <h2 className="mb-2 font-semibold">Activities</h2>
              <div className="flex flex-wrap gap-2">
                {activities.map((a) => (
                  <Badge key={a} variant="secondary">
                    {a}
                  </Badge>
                ))}
              </div>
            </div>
          )}

          <Card className="mt-6">
            <CardHeader>
              <CardTitle className="text-base">Weather</CardTitle>
            </CardHeader>
            <CardContent>
              <WeatherWidget latitude={campsite.latitude} longitude={campsite.longitude} />
            </CardContent>
          </Card>

          <Card className="mt-6">
            <CardHeader>
              <CardTitle className="text-base">Location</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-72 w-full overflow-hidden rounded-lg">
                <CampsiteMapLoader
                  campsites={[
                    {
                      id: campsite.id,
                      name: campsite.name,
                      town: campsite.town,
                      state: campsite.state,
                      latitude: campsite.latitude,
                      longitude: campsite.longitude,
                      pricePerNightCents: campsite.pricePerNightCents,
                    },
                  ]}
                />
              </div>
            </CardContent>
          </Card>

          <div className="mt-6">
            <div className="mb-3 flex items-center justify-between">
              <h2 className="font-semibold">
                Camper Showcases ({campsite.experiences.length})
              </h2>
              {isCamper && (
                <Button asChild variant="outline" size="sm">
                  <Link href={`/account/showcases/new?campsiteId=${campsite.id}`}>
                    Share your showcase
                  </Link>
                </Button>
              )}
            </div>
            {campsite.experiences.length === 0 ? (
              <p className="text-sm text-muted-foreground">
                No showcases from campers yet — be the first to share your trip here.
              </p>
            ) : (
              <div className="grid gap-4 sm:grid-cols-2">
                {campsite.experiences.map((exp) => (
                  <Card key={exp.id} className="overflow-hidden pt-0">
                    {exp.images[0] && (
                      <div
                        className="h-32 w-full bg-cover bg-center"
                        style={{ backgroundImage: `url(${exp.images[0].url})` }}
                      />
                    )}
                    <CardHeader>
                      <CardTitle className="text-base">{exp.title}</CardTitle>
                      <Link
                        href={`/campers/${exp.user.id}`}
                        className="text-sm text-primary hover:underline"
                      >
                        {exp.user.id === session?.user?.id ? "You" : exp.user.name}
                      </Link>
                    </CardHeader>
                    <CardContent>
                      <p className="line-clamp-2 text-sm text-muted-foreground">{exp.story}</p>
                      <p className="mt-2 text-xs text-muted-foreground">
                        {exp.experienceDate.toLocaleDateString()}
                      </p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </div>
        </div>

        <div>
          <Card>
            <CardHeader>
              <CardTitle>
                RM {(campsite.pricePerNightCents / 100).toFixed(2)}{" "}
                <span className="text-sm font-normal text-muted-foreground">/ night</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              {isCamper && !eligible ? (
                <div className="space-y-3">
                  <DifficultyBadge level={campsite.difficulty} size="lg" />
                  <p className="text-sm text-muted-foreground">
                    You&apos;re currently{" "}
                    <strong>{session?.user?.skillLevel ?? "unranked"}</strong>. Level up to
                    unlock this campsite.
                  </p>
                  <a
                    href="/account/level-up"
                    className="inline-block text-sm font-medium text-primary underline"
                  >
                    View level-up requirements
                  </a>
                </div>
              ) : (
                <BookingForm
                  campsiteId={campsite.id}
                  pricePerNightCents={campsite.pricePerNightCents}
                  maxGuests={campsite.maxGuests}
                  bookedRanges={bookedRanges}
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
