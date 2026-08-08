import Link from "next/link";
import { Camera } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { DangerBadge } from "@/components/survival/danger-badge";

export default async function SurvivalGuidePage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const { category } = await searchParams;

  const [entries, categories] = await Promise.all([
    prisma.survivalGuideEntry.findMany({
      where: category ? { category } : undefined,
      orderBy: { createdAt: "asc" },
    }),
    prisma.survivalGuideEntry.findMany({ distinct: ["category"], select: { category: true } }),
  ]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <h1 className="mb-2 text-3xl font-bold">Wilderness Survival Guide</h1>
      <p className="mb-6 text-muted-foreground">
        Read up before you head into the wild — water, fire, foraging safety, wildlife
        regulations, and general camp safety.
      </p>

      <Card className="mb-8 flex flex-col items-start gap-3 border-dashed p-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-medium">Plant / Fungus Image Helper</p>
          <p className="text-sm text-muted-foreground">
            Upload a photo for an AI guess — general-purpose visual aid only, not a safety check.
          </p>
        </div>
        <Button asChild variant="outline">
          <Link href="/survival/identify">
            <Camera className="size-4" />
            Try the identifier
          </Link>
        </Button>
      </Card>

      <div className="mb-8 flex flex-wrap gap-2">
        <Link
          href="/survival"
          className={`rounded-full border px-4 py-1.5 text-sm font-medium ${
            !category ? "bg-primary text-primary-foreground" : "hover:bg-muted"
          }`}
        >
          All
        </Link>
        {categories.map((c) => (
          <Link
            key={c.category}
            href={`/survival?category=${encodeURIComponent(c.category)}`}
            className={`rounded-full border px-4 py-1.5 text-sm font-medium ${
              category === c.category ? "bg-primary text-primary-foreground" : "hover:bg-muted"
            }`}
          >
            {c.category}
          </Link>
        ))}
      </div>

      {entries.length === 0 ? (
        <p className="text-muted-foreground">
          Guide content is being prepared — check back soon.
        </p>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {entries.map((entry) => (
            <Link key={entry.id} href={`/survival/${entry.slug}`}>
              <Card className="h-full overflow-hidden pt-0 transition-shadow hover:shadow-md">
                <div
                  className="h-36 w-full bg-cover bg-center"
                  style={{ backgroundImage: `url(${entry.coverImageUrl})` }}
                />
                <CardHeader>
                  <div className="mb-1 flex items-center justify-between">
                    <span className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                      {entry.category}
                    </span>
                    <DangerBadge level={entry.dangerLevel} />
                  </div>
                  <CardTitle className="text-lg">{entry.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">{entry.summary}</p>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
