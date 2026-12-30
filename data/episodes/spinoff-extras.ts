import type { DataEntries, DataId, Episode, EpisodeIdBase } from '@/types/Data';
import { defineEntries } from '@/utils/dataEntries';

// 少年ジャンプ＋での公開日。単行本26巻にも収録。
const spinoffExtraEpisodesEntries = [
  ['episode_spinoff_extra_1', {
    workId: 'work_spinoff_rentaro_family_no_family_no_nichijou',
    label: '番外編',
    title: '3匹の子ブタ',
    publishedAt: [2026, 7, 2],
  }],
] as const satisfies DataEntries<EpisodeIdBase<'spinoff_extra'>, Episode>;

export type SpinoffExtraEpisodeId = DataId<typeof spinoffExtraEpisodesEntries>;

export const SPINOFF_EXTRA_EPISODES: ReadonlyMap<SpinoffExtraEpisodeId, Episode> = defineEntries(spinoffExtraEpisodesEntries);
