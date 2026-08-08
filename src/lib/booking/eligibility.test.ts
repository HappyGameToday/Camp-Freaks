import { describe, expect, it } from "vitest";
import { canBookCampsite } from "@/lib/booking/eligibility";

describe("canBookCampsite", () => {
  it("allows a Rookie to book Lv1", () => {
    expect(canBookCampsite("ROOKIE", "LV1")).toBe(true);
  });

  it("blocks a Rookie from Lv2", () => {
    expect(canBookCampsite("ROOKIE", "LV2")).toBe(false);
  });

  it("blocks a Rookie from Lv3", () => {
    expect(canBookCampsite("ROOKIE", "LV3")).toBe(false);
  });

  it("allows Intermediate to book Lv1 and Lv2", () => {
    expect(canBookCampsite("INTERMEDIATE", "LV1")).toBe(true);
    expect(canBookCampsite("INTERMEDIATE", "LV2")).toBe(true);
  });

  it("blocks Intermediate from Lv3", () => {
    expect(canBookCampsite("INTERMEDIATE", "LV3")).toBe(false);
  });

  it("allows Professional to book every tier", () => {
    expect(canBookCampsite("PROFESSIONAL", "LV1")).toBe(true);
    expect(canBookCampsite("PROFESSIONAL", "LV2")).toBe(true);
    expect(canBookCampsite("PROFESSIONAL", "LV3")).toBe(true);
  });

  it("treats a null skill level (onboarding incomplete) as Lv1-only", () => {
    expect(canBookCampsite(null, "LV1")).toBe(true);
    expect(canBookCampsite(null, "LV2")).toBe(false);
    expect(canBookCampsite(undefined, "LV3")).toBe(false);
  });
});
