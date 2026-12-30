import type { AnimeSeason, AnimeSeasonIdBase, DataEntries, DataId } from '@/types/Data';
import { defineEntries } from '@/utils/dataEntries';

const animeSeasonsEntries = [
  ['anime_season_1', {
    workId: 'work_main_hyakkano',
    label: '第1期',
    startDate: [2023, 10, 8],
    endDate: [2023, 12, 24],
  }],
  ['anime_season_2', {
    workId: 'work_main_hyakkano',
    label: '第2期',
    startDate: [2025, 1, 12],
    endDate: [2025, 3, 30],
  }],
  ['anime_season_3', {
    workId: 'work_main_hyakkano',
    label: '第3期',
    startDate: [2026, 7, 5],
    endDate: [2026, 9, 20],
  }],
] as const satisfies DataEntries<AnimeSeasonIdBase, AnimeSeason>;

export type AnimeSeasonId = DataId<typeof animeSeasonsEntries>;

export const ANIME_SEASONS: ReadonlyMap<AnimeSeasonId, AnimeSeason> = defineEntries(animeSeasonsEntries);
