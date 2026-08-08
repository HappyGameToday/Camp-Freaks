import { prisma } from "@/lib/prisma";
import { requireRole } from "@/lib/require-role";
import { ExperienceForm } from "@/components/experiences/experience-form";

export default async function NewShowcasePage({
  searchParams,
}: {
  searchParams: Promise<{ campsiteId?: string }>;
}) {
  await requireRole("CAMPER");
  const { campsiteId } = await searchParams;

  const campsites = await prisma.campsite.findMany({
    select: { id: true, name: true },
    orderBy: { name: "asc" },
  });

  return (
    <div className="mx-auto max-w-2xl px-4 py-12">
      <h1 className="mb-2 text-2xl font-bold">Add a Camping Showcase</h1>
      <p className="mb-6 text-sm text-muted-foreground">
        Share a real trip with photos — it counts toward leveling up and appears on your public
        profile and the community feed.
      </p>
      <ExperienceForm campsites={campsites} defaultCampsiteId={campsiteId} />
    </div>
  );
}
