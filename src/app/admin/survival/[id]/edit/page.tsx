import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { readGuideMdx } from "@/lib/survival/content";
import { SurvivalGuideForm } from "@/components/survival/survival-guide-form";
import type { SurvivalGuideInput } from "@/lib/validation/survival";

export default async function EditSurvivalGuidePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const entry = await prisma.survivalGuideEntry.findUnique({ where: { id } });
  if (!entry) notFound();

  let body = "";
  try {
    body = await readGuideMdx(entry.slug);
  } catch {
    body = "";
  }

  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold">Edit {entry.title}</h1>
      <SurvivalGuideForm
        entryId={entry.id}
        defaultValues={{
          slug: entry.slug,
          title: entry.title,
          category: entry.category as SurvivalGuideInput["category"],
          dangerLevel: entry.dangerLevel,
          summary: entry.summary,
          coverImageUrl: entry.coverImageUrl,
          body,
        }}
      />
    </div>
  );
}
