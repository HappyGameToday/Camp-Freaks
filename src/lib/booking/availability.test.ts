import { describe, expect, it } from "vitest";
import { nightsBetween, rangesOverlap } from "@/lib/booking/availability";

const d = (s: string) => new Date(s);

describe("rangesOverlap", () => {
  it("detects a clear overlap", () => {
    expect(rangesOverlap(d("2026-01-05"), d("2026-01-10"), d("2026-01-08"), d("2026-01-12"))).toBe(true);
  });

  it("detects identical ranges as overlapping", () => {
    expect(rangesOverlap(d("2026-01-05"), d("2026-01-10"), d("2026-01-05"), d("2026-01-10"))).toBe(true);
  });

  it("treats back-to-back ranges (checkout == next checkin) as non-overlapping", () => {
    expect(rangesOverlap(d("2026-01-05"), d("2026-01-10"), d("2026-01-10"), d("2026-01-15"))).toBe(false);
  });

  it("detects no overlap for clearly separate ranges", () => {
    expect(rangesOverlap(d("2026-01-05"), d("2026-01-10"), d("2026-02-01"), d("2026-02-05"))).toBe(false);
  });

  it("detects overlap when one range fully contains the other", () => {
    expect(rangesOverlap(d("2026-01-01"), d("2026-01-31"), d("2026-01-10"), d("2026-01-12"))).toBe(true);
  });
});

describe("nightsBetween", () => {
  it("computes whole nights between two dates", () => {
    expect(nightsBetween(d("2026-01-05"), d("2026-01-08"))).toBe(3);
  });

  it("returns 0 for identical dates rather than a negative number", () => {
    expect(nightsBetween(d("2026-01-05"), d("2026-01-05"))).toBe(0);
  });

  it("clamps to 0 when checkout is before checkin", () => {
    expect(nightsBetween(d("2026-01-10"), d("2026-01-05"))).toBe(0);
  });
});
