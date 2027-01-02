import type { ReleasedLevel } from '@/types/ReleasedLevel';
import { RELEASED_LEVELS } from '@/constants/released-level';

export function getTargetReleasedLevels(releasedLevel: ReleasedLevel) {
  const levelIndex = RELEASED_LEVELS.findIndex((level) => level === releasedLevel);
  return RELEASED_LEVELS.slice(0, levelIndex + 1);
}
