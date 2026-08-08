"use client";

import { useEffect, useState } from "react";
import { CloudRain, Sun, Wind } from "lucide-react";
import type { WeatherForecast } from "@/lib/weather/openMeteo";

export function WeatherWidget({ latitude, longitude }: { latitude: number; longitude: number }) {
  const [forecast, setForecast] = useState<WeatherForecast | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    fetch(`/api/weather?lat=${latitude}&lon=${longitude}`)
      .then((res) => res.json())
      .then((data: WeatherForecast) => {
        if (!cancelled) setForecast(data);
      })
      .catch(() => {
        if (!cancelled) setForecast({ source: "unavailable", days: [] });
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [latitude, longitude]);

  if (loading) {
    return <p className="text-sm text-muted-foreground">Loading live weather...</p>;
  }

  if (!forecast || forecast.source === "unavailable" || forecast.days.length === 0) {
    return <p className="text-sm text-muted-foreground">Weather forecast unavailable.</p>;
  }

  const next5 = forecast.days.slice(0, 5);

  return (
    <div>
      <p className="mb-2 text-xs font-medium uppercase tracking-wide text-muted-foreground">
        Live 5-day forecast (Open-Meteo)
      </p>
      <div className="grid grid-cols-5 gap-2 text-center">
        {next5.map((d) => (
          <div key={d.date} className="rounded-md border bg-card p-2">
            <p className="text-xs text-muted-foreground">
              {new Date(d.date).toLocaleDateString("en-MY", { weekday: "short" })}
            </p>
            <div className="my-1 flex justify-center">
              {d.precipitationProbabilityMax > 40 ? (
                <CloudRain className="size-4 text-chart-3" />
              ) : (
                <Sun className="size-4 text-chart-2" />
              )}
            </div>
            <p className="text-xs font-medium">
              {Math.round(d.tempMinC)}–{Math.round(d.tempMaxC)}°C
            </p>
            {d.windSpeedMaxKmh > 25 && (
              <p className="mt-0.5 flex items-center justify-center gap-0.5 text-[10px] text-muted-foreground">
                <Wind className="size-3" />
                {Math.round(d.windSpeedMaxKmh)} km/h
              </p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
