import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { requireUser } from "@/lib/require-role";
import { prisma } from "@/lib/prisma";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { PrintButton } from "@/components/account/print-button";
import type { DailyWeather } from "@/lib/weather/openMeteo";

interface ChecklistItem {
  category: string;
  item: string;
  reason: string;
}

export default async function ChecklistDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const user = await requireUser();

  const checklist = await prisma.packingChecklist.findUnique({ where: { id } });
  if (!checklist || checklist.userId !== user.id) notFound();

  const campsite = checklist.campsiteId
    ? await prisma.campsite.findUnique({
        where: { id: checklist.campsiteId },
        select: { id: true, name: true, town: true, state: true },
      })
    : null;

  const items = JSON.parse(checklist.itemsJson) as ChecklistItem[];
  const weatherDays = JSON.parse(checklist.weatherSummaryJson) as DailyWeather[];

  const grouped = items.reduce<Record<string, ChecklistItem[]>>((acc, item) => {
    (acc[item.category] ??= []).push(item);
    return acc;
  }, {});

  return (
    <div className="mx-auto max-w-2xl px-4 py-12 print:py-0">
      <div className="mb-6 flex items-center justify-between print:hidden">
        <Link
          href="/account/checklist"
          className="flex items-center gap-1 text-sm font-medium hover:text-primary"
        >
          <ArrowLeft className="size-4" />
          Back to checklists
        </Link>
        <PrintButton />
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-xl">
            {checklist.tripDurationDays}-day trip
            {campsite && ` to ${campsite.name}`}
          </CardTitle>
          <p className="text-xs text-muted-foreground">
            {campsite && `${campsite.town}, ${campsite.state} · `}
            Generated {checklist.createdAt.toLocaleString()}
          </p>
        </CardHeader>
        <CardContent className="space-y-6">
          {weatherDays.length > 0 && (
            <>
              <div>
                <p className="mb-2 text-sm font-semibold">Forecast used</p>
                <div className="space-y-1 text-sm text-muted-foreground">
                  {weatherDays.map((d) => (
                    <p key={d.date}>
                      {new Date(d.date).toLocaleDateString()}: {Math.round(d.tempMinC)}–
                      {Math.round(d.tempMaxC)}°C, {Math.round(d.precipitationProbabilityMax)}%
                      rain chance
                    </p>
                  ))}
                </div>
              </div>
              <Separator />
            </>
          )}

          <div className="space-y-4">
            {Object.entries(grouped).map(([category, categoryItems]) => (
              <div key={category}>
                <p className="mb-1 text-sm font-semibold">{category}</p>
                <ul className="space-y-1">
                  {categoryItems.map((item) => (
                    <li key={item.item} className="text-sm">
                      <span className="font-medium">{item.item}</span>
                      <span className="text-muted-foreground"> — {item.reason}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
