/**
 * ADHDer — XP Utilities
 * Level calculation per Blueprint: level = int(sqrt(totalXP / 50))
 */

export function calculateLevel(totalXP: number): number {
  return Math.floor(Math.sqrt(totalXP / 50));
}

export function xpForLevel(level: number): number {
  return level * level * 50;
}

export function xpToNextLevel(totalXP: number): number {
  const currentLevel = calculateLevel(totalXP);
  const nextLevelXP = xpForLevel(currentLevel + 1);
  return nextLevelXP - totalXP;
}

export function xpProgressInLevel(totalXP: number): number {
  const currentLevel = calculateLevel(totalXP);
  const currentLevelXP = xpForLevel(currentLevel);
  const nextLevelXP = xpForLevel(currentLevel + 1);
  const range = nextLevelXP - currentLevelXP;
  if (range === 0) return 0;
  return (totalXP - currentLevelXP) / range;
}

// XP award values per Blueprint
export const XP_VALUES = {
  start_task: 5,
  complete_step: 10,
  complete_task: 25,
  recovery: 15,
  cbt_complete: 20,
  assessment_complete: 30,
  quest_complete: 50,
} as const;
