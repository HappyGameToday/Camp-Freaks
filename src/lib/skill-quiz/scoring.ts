import type { SkillLevel } from "@prisma/client";

// Simple thirds: 0-7/20 -> Rookie, 8-14/20 -> Intermediate, 15-20/20 -> Professional,
// expressed as ratios so it scales if a quiz's question count ever changes.
export function scoreToLevel(score: number, total: number): SkillLevel {
  const ratio = total > 0 ? score / total : 0;
  if (ratio >= 0.75) return "PROFESSIONAL"; // 15/20
  if (ratio >= 0.4) return "INTERMEDIATE"; // 8/20
  return "ROOKIE";
}
