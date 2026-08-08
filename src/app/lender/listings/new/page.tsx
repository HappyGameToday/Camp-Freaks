import { prisma } from "@/lib/prisma";
import { GearForm } from "@/components/gear/gear-form";

export default async function NewGearListingPage() {
  const campsites = await prisma.campsite.findMany({
    select: { id: true, name: true },
    orderBy: { name: "asc" },
  });

  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold">List new gear</h1>
      <GearForm campsites={campsites} />
    </div>
  );
}
