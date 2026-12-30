import { ANIME_EPISODES } from '@data/anime/episodes';
import { ANIME_SEASONS } from '@data/anime/seasons';
import { MAIN_EPISODES } from '@data/episodes/main';
import { MAIN_EXTRA_EPISODES } from '@data/episodes/main-extras';
import { SPINOFF_EPISODES } from '@data/episodes/spinoff';
import { SPINOFF_EXTRA_EPISODES } from '@data/episodes/spinoff-extras';
import { MAIN_VOLUMES } from '@data/volumes/main';
import { MAIN_WORKS } from '@data/works/main';
import { SPINOFF_WORKS } from '@data/works/spinoff';

import type { Episode, ReleasedInfo, Work, WorkReferenceId } from '@/types/Data';
import type { LatestReleasedData } from '@/types/LatestReleasedData';
import { ReleasedLevel } from '@/types/ReleasedLevel';
import { getTargetReleasedLevels } from '@/utils/released-level';

const EPISODES_BY_ID: ReadonlyMap<string, Episode> = new Map<string, Episode>([
  ...MAIN_EPISODES,
  ...MAIN_EXTRA_EPISODES,
  ...SPINOFF_EPISODES,
  ...SPINOFF_EXTRA_EPISODES,
]);

const WORKS_BY_ID: ReadonlyMap<string, Work> = new Map<string, Work>([...MAIN_WORKS, ...SPINOFF_WORKS]);
for (const [workId, work] of WORKS_BY_ID) {
  if (work.basedOnWorkId !== undefined && !WORKS_BY_ID.has(work.basedOnWorkId)) {
    throw new Error(`Work ${workId} references an unknown work: ${work.basedOnWorkId}`);
  }
}

const VOLUME_EPISODE_IDS = new Set<string>();
for (const [volumeId, volume] of MAIN_VOLUMES) {
  for (const episodeId of volume.episodeIds ?? []) {
    if (!EPISODES_BY_ID.has(episodeId)) {
      throw new Error(`Volume ${volumeId} references an unknown episode: ${episodeId}`);
    }
    if (VOLUME_EPISODE_IDS.has(episodeId)) {
      throw new Error(`Episode ${episodeId} is included in multiple volumes`);
    }
    VOLUME_EPISODE_IDS.add(episodeId);
  }
}

export function validateShortName(name: string[], hiragana: string[], shortNameIndex: number) {
  if (shortNameIndex < 0) throw new Error(`Short name index ${shortNameIndex} is less than 0 for ${name.join('')}`);
  if (shortNameIndex >= name.length) throw new Error(`Short name index ${shortNameIndex} is out of bounds for ${name.join('')}`);
  if (shortNameIndex >= hiragana.length) throw new Error(`Short name index ${shortNameIndex} is out of bounds for hiragana of ${name.join('')}`);
  const shortName = name[shortNameIndex];
  const shortNameHiragana = hiragana[shortNameIndex];
  if (!shortName) throw new Error(`Short name is empty for ${name.join('')} at index ${shortNameIndex}`);
  if (!shortNameHiragana) throw new Error(`Short name hiragana is empty for ${name.join('')} at index ${shortNameIndex}`);
  return { shortName, shortNameHiragana };
}
export function joinName(name: string[]): string {
  return name.join('');
}

// NOTE: ジャンプ＋公開判定は当面、Episode.publishedAt の有無で行う。
// 公開範囲の管理方法は別途見直す予定。
export function isReleasedOnJumpPlus(episodeId: string | undefined): boolean {
  if (episodeId === undefined) return false;
  return EPISODES_BY_ID.get(episodeId)?.publishedAt !== undefined;
}

export function getWorkById(workId: WorkReferenceId | undefined): Work | undefined {
  return workId === undefined ? undefined : WORKS_BY_ID.get(workId);
}

export function checkReleasedData(data: ReleasedInfo, releasedLevel: ReleasedLevel): boolean {
  const targetLevels = getTargetReleasedLevels(releasedLevel);
  return targetLevels.some((level) => {
    switch (level) {
      case ReleasedLevel.anime: {
        return data.releaseAnimeSeasonId !== undefined;
      }
      case ReleasedLevel.comics: {
        return data.releaseOriginalMainVolumeId !== undefined;
      }
      case ReleasedLevel.jumpPlus: {
        return isReleasedOnJumpPlus(data.releaseOriginalMainEpisodeId) || isReleasedOnJumpPlus(data.releaseOriginalSpinoffEpisodeId);
      }
      case ReleasedLevel.youngJump: {
        return data.releaseOriginalMainEpisodeId !== undefined || data.releaseOriginalSpinoffEpisodeId !== undefined;
      }
      default: {
        level satisfies never;
        return false;
      }
    }
  });
}

export function filterReleasedData<T extends string, U extends ReleasedInfo>(dataList: ReadonlyMap<T, U> | [T, U][], releasedLevel: ReleasedLevel): [T, U][] {
  return Array.from(dataList).filter(([, data]) => checkReleasedData(data, releasedLevel));
}

export function getLatestReleasedData(): LatestReleasedData {
  // 各コレクションは話数・巻数順に並んでいるため、配列順で最新を取る。
  const latestAnimeSeason = Array.from(ANIME_SEASONS.values()).filter((season) => season.startDate !== undefined).at(-1);
  const latestAnimeEpisode = Array.from(ANIME_EPISODES.values()).filter((episode) => episode.airedAt !== undefined).at(-1);
  const latestComicsVolume = Array.from(MAIN_VOLUMES.values()).filter((volume) => volume.publishedAt !== undefined).at(-1);
  const latestJumpPlusMainEpisode = Array.from(MAIN_EPISODES.values()).filter((episode) => episode.publishedAt !== undefined).at(-1);
  const latestJumpPlusSpinoffEpisode = Array.from(SPINOFF_EPISODES.values()).filter((episode) => episode.publishedAt !== undefined).at(-1);
  const latestYoungJumpMainEpisode = Array.from(MAIN_EPISODES.values()).at(-1);
  const latestYoungJumpSpinoffEpisode = Array.from(SPINOFF_EPISODES.values()).at(-1);

  return {
    animeSeason: latestAnimeSeason?.label ?? '',
    animeEpisode: latestAnimeEpisode?.label ?? null,
    comicsVolume: latestComicsVolume?.label ?? '',
    jumpPlusMainChapter: latestJumpPlusMainEpisode?.label ?? '',
    jumpPlusSpinoffChapter: latestJumpPlusSpinoffEpisode?.label ?? '',
    youngJumpMainChapter: latestYoungJumpMainEpisode?.label ?? '',
    youngJumpSpinoffChapter: latestYoungJumpSpinoffEpisode?.label ?? '',
  };
}
