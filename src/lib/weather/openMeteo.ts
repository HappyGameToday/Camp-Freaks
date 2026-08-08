export interface DailyWeather {
  date: string;
  tempMaxC: number;
  tempMinC: number;
  precipitationSumMm: number;
  precipitationProbabilityMax: number;
  windSpeedMaxKmh: number;
  uvIndexMax: number;
}

export interface WeatherForecast {
  source: "forecast" | "unavailable";
  days: DailyWeather[];
}

const FORECAST_URL = "https://api.open-meteo.com/v1/forecast";

// Open-Meteo's free forecast endpoint only covers ~16 days out.
const MAX_FORECAST_DAYS = 16;

export async function getForecast(
  latitude: number,
  longitude: number
): Promise<WeatherForecast> {
  const params = new URLSearchParams({
    latitude: String(latitude),
    longitude: String(longitude),
    daily:
      "temperature_2m_max,temperature_2m_min,precipitation_sum,precipitation_probability_max,windspeed_10m_max,uv_index_max",
    timezone: "Asia/Kuala_Lumpur",
    forecast_days: String(MAX_FORECAST_DAYS),
  });

  const res = await fetch(`${FORECAST_URL}?${params.toString()}`, {
    next: { revalidate: 60 * 30 },
  });

  if (!res.ok) {
    return { source: "unavailable", days: [] };
  }

  const data = await res.json();
  const daily = data.daily;
  if (!daily?.time) {
    return { source: "unavailable", days: [] };
  }

  const days: DailyWeather[] = daily.time.map((date: string, i: number) => ({
    date,
    tempMaxC: daily.temperature_2m_max[i],
    tempMinC: daily.temperature_2m_min[i],
    precipitationSumMm: daily.precipitation_sum[i],
    precipitationProbabilityMax: daily.precipitation_probability_max[i],
    windSpeedMaxKmh: daily.windspeed_10m_max[i],
    uvIndexMax: daily.uv_index_max[i],
  }));

  return { source: "forecast", days };
}

export function pickForecastRange(
  forecast: WeatherForecast,
  startDate: Date,
  endDate: Date
): DailyWeather[] {
  const start = startDate.toISOString().slice(0, 10);
  const end = endDate.toISOString().slice(0, 10);
  return forecast.days.filter((d) => d.date >= start && d.date <= end);
}
