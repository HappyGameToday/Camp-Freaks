import { NextRequest, NextResponse } from "next/server";
import { getForecast } from "@/lib/weather/openMeteo";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const lat = Number(searchParams.get("lat"));
  const lon = Number(searchParams.get("lon"));

  if (Number.isNaN(lat) || Number.isNaN(lon)) {
    return NextResponse.json(
      { error: "lat and lon query params are required" },
      { status: 400 }
    );
  }

  const forecast = await getForecast(lat, lon);
  return NextResponse.json(forecast);
}
