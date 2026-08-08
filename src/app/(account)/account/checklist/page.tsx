import Link from "next/link";
import { requireUser } from "@/lib/require-role";
import { prisma } from "@/lib/prisma";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ChecklistGeneratorForm } from "@/components/checklist/checklist-generator-form";

export default async function ChecklistPage() {
  const user = await requireUser();
  const [checklists, campsites] = await Promise.all([
    prisma.packingChecklist.findMany({
      where: { userId: user.id },
      orderBy: { createdAt: "desc" },
      take: 5,
    }),
    prisma.campsite.findMany({ select: { id: true, name: true }, orderBy: { name: "asc" } }),
  ]);

  return (
    <div className="mx-auto max-w-2xl px-4 py-12">
      <h1 className="mb-2 text-2xl font-bold">Smart Packing Checklist</h1>
      <p className="mb-6 text-sm text-muted-foreground">
        Pick a campsite and trip length — we pull the live weather forecast and
        suggest what to pack.
      </p>

      <ChecklistGeneratorForm campsites={campsites} />

      {checklists.length > 0 && (
        <div className="mt-10">
          <h2 className="mb-3 text-lg font-semibold">Past checklists</h2>
          <div className="space-y-3">
            {checklists.map((c) => (
              <Link key={c.id} href={`/account/checklist/${c.id}`}>
                <Card className="transition-shadow hover:shadow-md">
                  <CardHeader>
                    <CardTitle className="text-sm font-medium">
                      {c.tripDurationDays}-day trip · {c.createdAt.toLocaleDateString()}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="text-xs text-muted-foreground">
                    {(JSON.parse(c.itemsJson) as { item: string }[]).length} items generated —
                    view checklist
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
