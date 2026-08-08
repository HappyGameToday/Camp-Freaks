import type { DailyWeather } from "@/lib/weather/openMeteo";

export interface ChecklistItem {
  category: string;
  item: string;
  reason: string;
}

export interface ChecklistInput {
  weatherDays: DailyWeather[];
  tripDurationDays: number;
  guestCount: number;
}

const BASE_ITEMS: ChecklistItem[] = [
  { category: "Essentials", item: "ID / permit copies", reason: "Required at most Malaysian campsites and forest reserves" },
  { category: "Essentials", item: "First-aid kit", reason: "Standard safety essential for any trip" },
  { category: "Essentials", item: "Headlamp + spare batteries", reason: "Standard safety essential for any trip" },
  { category: "Essentials", item: "Map & compass", reason: "Standard safety essential for any trip" },
  { category: "Essentials", item: "Trash bags", reason: "Leave No Trace — pack out everything you bring in" },
  { category: "Essentials", item: "Cash", reason: "Many rural campsites don't accept cards" },
];

export function generateChecklist(input: ChecklistInput): ChecklistItem[] {
  const { weatherDays, tripDurationDays, guestCount } = input;
  const items: ChecklistItem[] = [...BASE_ITEMS];

  const maxRainProb = Math.max(0, ...weatherDays.map((d) => d.precipitationProbabilityMax));
  const minTemp = weatherDays.length ? Math.min(...weatherDays.map((d) => d.tempMinC)) : null;
  const maxTemp = weatherDays.length ? Math.max(...weatherDays.map((d) => d.tempMaxC)) : null;
  const maxUv = Math.max(0, ...weatherDays.map((d) => d.uvIndexMax));
  const maxWind = Math.max(0, ...weatherDays.map((d) => d.windSpeedMaxKmh));

  if (maxRainProb > 40) {
    const reason = `Rain probability up to ${Math.round(maxRainProb)}% during your stay`;
    items.push(
      { category: "Rain", item: "Rain fly / tarp", reason },
      { category: "Rain", item: "Waterproof dry bags", reason },
      { category: "Rain", item: "Quick-dry clothing", reason },
      { category: "Rain", item: "Gaiters", reason }
    );
  }

  if (minTemp !== null && minTemp < 20) {
    const reason = `Overnight lows around ${Math.round(minTemp)}°C`;
    items.push(
      { category: "Cold", item: "Insulated jacket", reason },
      { category: "Cold", item: "Thermal base layer", reason },
      { category: "Cold", item: "Warm-rated sleeping bag", reason }
    );
  }

  if (maxTemp !== null && maxTemp > 32) {
    const waterLiters = guestCount * tripDurationDays * 3;
    const reason = `Daytime highs around ${Math.round(maxTemp)}°C`;
    items.push(
      { category: "Heat", item: `Extra water (~${waterLiters}L total)`, reason },
      { category: "Heat", item: "Electrolyte packets", reason },
      { category: "Heat", item: "Sun hat", reason },
      { category: "Heat", item: "High-SPF sunscreen", reason }
    );
  }

  if (maxUv >= 8) {
    const reason = `UV index up to ${Math.round(maxUv)} (very high)`;
    items.push(
      { category: "Sun", item: "UV-rated sunglasses", reason },
      { category: "Sun", item: "Long-sleeve UV shirt", reason }
    );
  }

  if (maxWind > 30) {
    const reason = `Wind gusts up to ${Math.round(maxWind)} km/h expected`;
    items.push(
      { category: "Wind", item: "Extra tent stakes / guy-lines", reason },
      { category: "Wind", item: "Windbreaker", reason }
    );
  }

  const fuelCanisters = Math.max(1, Math.ceil(tripDurationDays / 2));
  items.push({
    category: "Consumables",
    item: `Food for ${tripDurationDays} day(s), ${guestCount} guest(s)`,
    reason: "Scaled to trip duration and guest count",
  });
  items.push({
    category: "Consumables",
    item: `Fuel canisters (~${fuelCanisters})`,
    reason: "Scaled to trip duration",
  });

  items.push({
    category: "Survival essentials",
    item: "Review the Water, Fire, and Foraging survival guides before you go",
    reason: "See /survival for detailed safety guidance",
  });

  return items;
}
