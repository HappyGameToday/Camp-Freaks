import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { getForecast, pickForecastRange } from "@/lib/weather/openMeteo";
import { generateChecklist } from "@/lib/checklist/generate";

export async function POST(request: NextRequest) {
  const session = await auth();
  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json();
  const campsiteId = typeof body.campsiteId === "string" ? body.campsiteId : null;
  const tripDurationDays = Number(body.tripDurationDays);
  const guestCount = Number(body.guestCount) || 1;
  const startDate = typeof body.startDate === "string" ? new Date(body.startDate) : new Date();

  if (
    !campsiteId ||
    !Number.isFinite(tripDurationDays) ||
    tripDurationDays < 1 ||
    Number.isNaN(startDate.getTime())
  ) {
    return NextResponse.json(
      { error: "campsiteId, startDate, and tripDurationDays are required" },
      { status: 400 }
    );
  }

  const campsite = await prisma.campsite.findUnique({ where: { id: campsiteId } });
  if (!campsite) {
    return NextResponse.json({ error: "Campsite not found" }, { status: 404 });
  }

  const forecast = await getForecast(campsite.latitude, campsite.longitude);
  const endDate = new Date(startDate.getTime() + tripDurationDays * 24 * 60 * 60 * 1000);
  // Only use days Open-Meteo actually returned for this date range — never substitute
  // a different date's weather and label it as the trip's forecast.
  const weatherDays =
    forecast.source === "forecast" ? pickForecastRange(forecast, startDate, endDate) : [];

  const weatherSource: "forecast" | "out-of-range" | "unavailable" =
    forecast.source !== "forecast" ? "unavailable" : weatherDays.length > 0 ? "forecast" : "out-of-range";

  const items = generateChecklist({ weatherDays, tripDurationDays, guestCount });

  const checklist = await prisma.packingChecklist.create({
    data: {
      userId: session.user.id,
      campsiteId,
      tripDurationDays,
      weatherSummaryJson: JSON.stringify(weatherDays),
      itemsJson: JSON.stringify(items),
    },
  });

  return NextResponse.json({
    id: checklist.id,
    campsiteName: campsite.name,
    tripDurationDays,
    weatherSource,
    weatherDays,
    items,
  });
}
