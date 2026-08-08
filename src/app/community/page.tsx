import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default async function CommunityPage() {
  const experiences = await prisma.campExperience.findMany({
    include: {
      user: { select: { id: true, name: true, avatarUrl: true, skillLevel: true } },
      campsite: { select: { id: true, name: true } },
      images: { orderBy: { sortOrder: "asc" }, take: 1 },
    },
    orderBy: { createdAt: "desc" },
    take: 60,
  });

  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <h1 className="mb-2 text-3xl font-bold">Community Showcases</h1>
      <p className="mb-8 text-muted-foreground">
        Real trips, real photos — shared by Camp Freaks campers.
      </p>

      {experiences.length === 0 ? (
        <p className="text-center text-muted-foreground">
          No showcases yet — be the first to share a trip.
        </p>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {experiences.map((exp) => (
            <Card key={exp.id} className="h-full overflow-hidden pt-0 transition-shadow hover:shadow-md">
              {exp.images[0] && (
                <div
                  className="h-40 w-full bg-cover bg-center"
                  style={{ backgroundImage: `url(${exp.images[0].url})` }}
                />
              )}
              <CardHeader>
                <CardTitle className="text-lg">{exp.title}</CardTitle>
                <Link
                  href={`/campers/${exp.user.id}`}
                  className="text-sm text-primary hover:underline"
                >
                  {exp.user.name}
                </Link>
              </CardHeader>
              <CardContent>
                <p className="line-clamp-3 text-sm text-muted-foreground">{exp.story}</p>
                <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                  <span>{exp.experienceDate.toLocaleDateString()}</span>
                  {exp.campsite && (
                    <>
                      <span>·</span>
                      <Link href={`/campsites/${exp.campsite.id}`} className="hover:underline">
                        {exp.campsite.name}
                      </Link>
                    </>
                  )}
                  {exp.user.skillLevel && (
                    <Badge variant="secondary" className="ml-auto">
                      {exp.user.skillLevel}
                    </Badge>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
