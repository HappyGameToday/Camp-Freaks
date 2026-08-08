import { describe, expect, it } from "vitest";
import { scoreToLevel } from "@/lib/skill-quiz/scoring";

describe("scoreToLevel", () => {
  it("classifies 0-7 out of 20 as Rookie", () => {
    expect(scoreToLevel(0, 20)).toBe("ROOKIE");
    expect(scoreToLevel(7, 20)).toBe("ROOKIE");
  });

  it("classifies 8-14 out of 20 as Intermediate", () => {
    expect(scoreToLevel(8, 20)).toBe("INTERMEDIATE");
    expect(scoreToLevel(14, 20)).toBe("INTERMEDIATE");
  });

  it("classifies 15-20 out of 20 as Professional", () => {
    expect(scoreToLevel(15, 20)).toBe("PROFESSIONAL");
    expect(scoreToLevel(20, 20)).toBe("PROFESSIONAL");
  });

  it("scales proportionally for a different total question count", () => {
    expect(scoreToLevel(3, 12)).toBe("ROOKIE"); // 25%
    expect(scoreToLevel(6, 12)).toBe("INTERMEDIATE"); // 50%
    expect(scoreToLevel(10, 12)).toBe("PROFESSIONAL"); // 83%
  });

  it("treats a zero-question quiz as Rookie rather than dividing by zero", () => {
    expect(scoreToLevel(0, 0)).toBe("ROOKIE");
  });
});
