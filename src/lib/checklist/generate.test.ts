import { describe, expect, it } from "vitest";
import { generateChecklist } from "@/lib/checklist/generate";
import type { DailyWeather } from "@/lib/weather/openMeteo";

function day(overrides: Partial<DailyWeather> = {}): DailyWeather {
  return {
    date: "2026-01-01",
    tempMaxC: 28,
    tempMinC: 24,
    precipitationSumMm: 0,
    precipitationProbabilityMax: 10,
    windSpeedMaxKmh: 10,
    uvIndexMax: 5,
    ...overrides,
  };
}

describe("generateChecklist", () => {
  it("always includes the base essentials", () => {
    const items = generateChecklist({ weatherDays: [day()], tripDurationDays: 2, guestCount: 2 });
    const names = items.map((i) => i.item);
    expect(names).toContain("First-aid kit");
    expect(names).toContain("Map & compass");
  });

  it("adds rain gear when precipitation probability is high", () => {
    const items = generateChecklist({
      weatherDays: [day({ precipitationProbabilityMax: 80 })],
      tripDurationDays: 2,
      guestCount: 2,
    });
    expect(items.some((i) => i.item === "Rain fly / tarp")).toBe(true);
  });

  it("does not add rain gear when precipitation probability is low", () => {
    const items = generateChecklist({
      weatherDays: [day({ precipitationProbabilityMax: 10 })],
      tripDurationDays: 2,
      guestCount: 2,
    });
    expect(items.some((i) => i.item === "Rain fly / tarp")).toBe(false);
  });

  it("adds cold-weather items when overnight lows are under 20°C", () => {
    const items = generateChecklist({
      weatherDays: [day({ tempMinC: 12 })],
      tripDurationDays: 2,
      guestCount: 2,
    });
    expect(items.some((i) => i.item === "Insulated jacket")).toBe(true);
  });

  it("adds heat-weather items and scales extra water by guests and days", () => {
    const items = generateChecklist({
      weatherDays: [day({ tempMaxC: 35 })],
      tripDurationDays: 3,
      guestCount: 4,
    });
    const waterItem = items.find((i) => i.item.startsWith("Extra water"));
    expect(waterItem).toBeDefined();
    expect(waterItem!.item).toContain("36L"); // 4 guests * 3 days * 3L
  });

  it("adds UV protection when UV index is very high", () => {
    const items = generateChecklist({
      weatherDays: [day({ uvIndexMax: 9 })],
      tripDurationDays: 2,
      guestCount: 2,
    });
    expect(items.some((i) => i.item === "UV-rated sunglasses")).toBe(true);
  });

  it("adds wind items when wind gusts exceed 30 km/h", () => {
    const items = generateChecklist({
      weatherDays: [day({ windSpeedMaxKmh: 40 })],
      tripDurationDays: 2,
      guestCount: 2,
    });
    expect(items.some((i) => i.item === "Windbreaker")).toBe(true);
  });

  it("scales fuel canisters with trip duration", () => {
    const short = generateChecklist({ weatherDays: [day()], tripDurationDays: 2, guestCount: 2 });
    const long = generateChecklist({ weatherDays: [day()], tripDurationDays: 6, guestCount: 2 });
    const shortFuel = short.find((i) => i.item.startsWith("Fuel canisters"))!.item;
    const longFuel = long.find((i) => i.item.startsWith("Fuel canisters"))!.item;
    expect(shortFuel).toContain("1");
    expect(longFuel).toContain("3");
  });

  it("handles an empty weather array without throwing", () => {
    expect(() =>
      generateChecklist({ weatherDays: [], tripDurationDays: 2, guestCount: 2 })
    ).not.toThrow();
  });
});
