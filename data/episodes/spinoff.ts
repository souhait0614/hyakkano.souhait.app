import type { DataEntries, DataId, Episode, EpisodeIdBase } from '@/types/Data';
import { defineEntries } from '@/utils/dataEntries';

const spinoffEpisodesEntries = [
  ['episode_spinoff_1', {
    workId: 'work_spinoff_rentaro_family_no_family_no_nichijou',
    label: '第1話',
    title: 'パラ凪乃とかパパ里とかばーろちくしょとか',
    publishedAt: [2026, 4, 9],
  }],
  ['episode_spinoff_2', {
    workId: 'work_spinoff_rentaro_family_no_family_no_nichijou',
    label: '第2話',
    title: 'ハルクとかマジだりーとか',
    publishedAt: [2026, 4, 30],
  }],
  ['episode_spinoff_3', {
    workId: 'work_spinoff_rentaro_family_no_family_no_nichijou',
    label: '第3話',
    title: 'ツンデレとかキッチュとか',
    publishedAt: [2026, 5, 21],
  }],
  ['episode_spinoff_4', {
    workId: 'work_spinoff_rentaro_family_no_family_no_nichijou',
    label: '第4話',
    title: 'ヒロ叔父とか',
    publishedAt: [2026, 6, 4],
  }],
  ['episode_spinoff_5', {
    workId: 'work_spinoff_rentaro_family_no_family_no_nichijou',
    label: '第5話',
    title: 'ばあちゃんズとか',
    publishedAt: [2026, 6, 11],
  }],
  ['episode_spinoff_6', {
    workId: 'work_spinoff_rentaro_family_no_family_no_nichijou',
    label: '第6話',
    title: '効率夫婦とか',
    publishedAt: [2026, 7, 30],
  }],
  ['episode_spinoff_7', {
    workId: 'work_spinoff_rentaro_family_no_family_no_nichijou',
    label: '第7話',
    title: 'ツンデレ(弟)とか',
    publishedAt: [2026, 8, 27],
  }],
  ['episode_spinoff_8', {
    workId: 'work_spinoff_rentaro_family_no_family_no_nichijou',
    label: '第8話',
    title: 'エンゼルとか',
    publishedAt: [2026, 9, 10],
  }],
  ['episode_spinoff_9', {
    workId: 'work_spinoff_rentaro_family_no_family_no_nichijou',
    label: '第9話',
    title: '静ママとか愛ママ愛パパとかママ里とか',
    publishedAt: [2026, 10, 8],
  }],
  ['episode_spinoff_10', {
    workId: 'work_spinoff_rentaro_family_no_family_no_nichijou',
    label: '第10話',
    title: 'ファミリーとか',
    publishedAt: [2026, 11, 5],
  }],
  ['episode_spinoff_11', {
    workId: 'work_spinoff_rentaro_family_no_family_no_nichijou',
    label: '第11話',
    title: 'はらぺこの夫婦とか',
    publishedAt: [2026, 11, 19],
  }],
  ['episode_spinoff_12', {
    workId: 'work_spinoff_rentaro_family_no_family_no_nichijou',
    label: '第12話',
    title: '花園さんと院田さん(母親Ver.)とか',
    publishedAt: [2026, 12, 3],
  }],
  ['episode_spinoff_13', {
    workId: 'work_spinoff_rentaro_family_no_family_no_nichijou',
    label: '第13話',
    title: 'メイド指導とか弁当バグとか',
    publishedAt: [2026, 12, 10],
  }],
  ['episode_spinoff_14', {
    workId: 'work_spinoff_rentaro_family_no_family_no_nichijou',
    label: '第14話',
    title: 'もみ離れとかパワーだどとか',
    // 少年ジャンプ＋未公開のため undefined
    publishedAt: undefined,
  }],
] as const satisfies DataEntries<EpisodeIdBase<'spinoff'>, Episode>;

export type SpinoffRegularEpisodeId = DataId<typeof spinoffEpisodesEntries>;

export const SPINOFF_EPISODES: ReadonlyMap<SpinoffRegularEpisodeId, Episode> = defineEntries(spinoffEpisodesEntries);
