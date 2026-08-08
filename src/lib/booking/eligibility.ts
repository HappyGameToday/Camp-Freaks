import type { CampsiteDifficulty, SkillLevel } from "@prisma/client";

const SKILL_RANK: Record<SkillLevel, number> = { ROOKIE: 1, INTERMEDIATE: 2, PROFESSIONAL: 3 };
const DIFFICULTY_RANK: Record<CampsiteDifficulty, number> = { LV1: 1, LV2: 2, LV3: 3 };

// Camper-only mechanic: a null skillLevel (onboarding not completed) is treated as
// Lv1-only rather than blocking everything outright.
export function canBookCampsite(
  skillLevel: SkillLevel | null | undefined,
  difficulty: CampsiteDifficulty
): boolean {
  if (!skillLevel) return difficulty === "LV1";
  return SKILL_RANK[skillLevel] >= DIFFICULTY_RANK[difficulty];
}
