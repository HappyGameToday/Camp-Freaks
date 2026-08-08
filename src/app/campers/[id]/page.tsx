import { notFound } from "next/navigation";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export default async function CamperProfilePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const user = await prisma.user.findUnique({
    where: { id, role: "CAMPER" },
    select: {
      id: true,
      name: true,
      avatarUrl: true,
      bio: true,
      skillLevel: true,
      createdAt: true,
      campExperiences: {
        orderBy: { createdAt: "desc" },
        include: {
          images: { orderBy: { sortOrder: "asc" }, take: 1 },
          campsite: { select: { id: true, name: true } },
        },
      },
    },
  });

  if (!user) notFound();

  return (
    <div className="mx-auto max-w-4xl px-4 py-12">
      <div className="flex items-center gap-4">
        <Avatar className="size-16">
          <AvatarImage src={user.avatarUrl ?? undefined} alt={user.name} />
          <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
        </Avatar>
        <div>
          <h1 className="text-2xl font-bold">{user.name}</h1>
          <div className="mt-1 flex items-center gap-2">
            {user.skillLevel && <Badge>{user.skillLevel}</Badge>}
            <span className="text-sm text-muted-foreground">
              Camping since {user.createdAt.getFullYear()}
            </span>
          </div>
        </div>
      </div>

      {user.bio && <p className="mt-6 max-w-2xl text-muted-foreground">{user.bio}</p>}

      <h2 className="mb-4 mt-10 text-xl font-semibold">
        Showcases ({user.campExperiences.length})
      </h2>

      {user.campExperiences.length === 0 ? (
        <p className="text-muted-foreground">No showcases shared yet.</p>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {user.campExperiences.map((exp) => (
            <Card key={exp.id} className="h-full overflow-hidden pt-0">
              {exp.images[0] && (
                <div
                  className="h-40 w-full bg-cover bg-center"
                  style={{ backgroundImage: `url(${exp.images[0].url})` }}
                />
              )}
              <CardHeader>
                <CardTitle className="text-lg">{exp.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="line-clamp-3 text-sm text-muted-foreground">{exp.story}</p>
                <div className="mt-3 flex items-center gap-2 text-xs text-muted-foreground">
                  <span>{exp.experienceDate.toLocaleDateString()}</span>
                  {exp.campsite && (
                    <>
                      <span>·</span>
                      <Link href={`/campsites/${exp.campsite.id}`} className="hover:underline">
                        {exp.campsite.name}
                      </Link>
                    </>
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
